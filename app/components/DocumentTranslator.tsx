"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import englishCatalog from "../../messages/auto.en.json";

const translations = englishCatalog as Record<string, string>;
let translationLookup: Map<string, string> | undefined;
const originalText = new WeakMap<Node, string>();
const originalAttributes = new WeakMap<Element, Map<string, string>>();
const translatedAttributes = [
  "alt",
  "aria-label",
  "content",
  "placeholder",
  "title",
] as const;

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function getTranslation(value: string) {
  if (!translationLookup) {
    translationLookup = new Map();
    const parser = new DOMParser();
    for (const [source, english] of Object.entries(translations)) {
      translationLookup.set(normalize(source), english);
      const decoded = parser.parseFromString(source, "text/html").body
        .textContent;
      if (decoded) translationLookup.set(normalize(decoded), english);
    }
  }
  return translationLookup.get(normalize(value));
}

function preserveWhitespace(source: string, translated: string) {
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  return `${leading}${translated}${trailing}`;
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    const text = root.textContent ?? "";
    const translated = getTranslation(text);
    if (translated) {
      if (!originalText.has(root)) originalText.set(root, text);
      root.textContent = preserveWhitespace(text, translated);
    }
    return;
  }

  if (root instanceof Element) {
    for (const attribute of translatedAttributes) {
      const value = root.getAttribute(attribute);
      if (!value) continue;
      const translated = getTranslation(value);
      if (translated) {
        let values = originalAttributes.get(root);
        if (!values) {
          values = new Map();
          originalAttributes.set(root, values);
        }
        if (!values.has(attribute)) values.set(attribute, value);
        root.setAttribute(attribute, translated);
      }
    }
  }

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
  );
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      const translated = getTranslation(text);
      if (translated) {
        if (!originalText.has(node)) originalText.set(node, text);
        node.textContent = preserveWhitespace(text, translated);
      }
    } else if (node instanceof Element) {
      for (const attribute of translatedAttributes) {
        const value = node.getAttribute(attribute);
        if (!value) continue;
        const translated = getTranslation(value);
        if (translated) {
          let values = originalAttributes.get(node);
          if (!values) {
            values = new Map();
            originalAttributes.set(node, values);
          }
          if (!values.has(attribute)) values.set(attribute, value);
          node.setAttribute(attribute, translated);
        }
      }
    }
    node = walker.nextNode();
  }
}

function restoreTree(root: Node) {
  const restore = (node: Node) => {
    const text = originalText.get(node);
    if (text !== undefined) {
      node.textContent = text;
      originalText.delete(node);
    }
    if (node instanceof Element) {
      const attributes = originalAttributes.get(node);
      if (attributes) {
        for (const [name, value] of attributes) node.setAttribute(name, value);
        originalAttributes.delete(node);
      }
    }
  };

  restore(root);
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
  );
  let node = walker.nextNode();
  while (node) {
    restore(node);
    node = walker.nextNode();
  }
}

/**
 * Covers legacy page copy while components are progressively migrated to
 * keyed next-intl messages. The static catalog keeps translation local and
 * deterministic; no translation service is contacted by the application.
 */
export default function DocumentTranslator() {
  const locale = useLocale();

  // Run only after React has hydrated the complete document. Mutating sibling
  // trees in a layout effect can race with hydration of Client Components.
  useEffect(() => {
    if (locale !== "en") {
      restoreTree(document.documentElement);
      return;
    }

    translateTree(document.documentElement);
    const observer = new MutationObserver((mutations) => {
      observer.disconnect();
      for (const mutation of mutations) {
        if (mutation.type === "attributes") {
          translateTree(mutation.target);
          continue;
        }
        for (const node of mutation.addedNodes) translateTree(node);
      }
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: [...translatedAttributes],
        childList: true,
        subtree: true,
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [...translatedAttributes],
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [locale]);

  return null;
}
