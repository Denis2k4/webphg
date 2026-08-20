'use client';

import { Calendar, Users, Hotel } from 'lucide-react';

export default function Booking() {
  return (
    <section className="py-20 md:py-28 lg:py-32 px-6 lg:px-8 luxury-dark text-white" id="booking">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold/60" />
            <span
              className="text-gold-soft tracking-[0.22em] text-xs uppercase"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
            >
              Đặt Phòng
            </span>
            <div className="w-12 h-px bg-gold/60" />
          </div>
          <h2
            className="text-4xl md:text-6xl mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Đặt Phòng Của Bạn
          </h2>
          <p
            className="text-white/65 text-base tracking-wide"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
          >
            Trải nghiệm sự sang trọng vô song
          </p>
        </div>

        {/* Form Card */}
        <form action="/dat-phong" method="GET" className="booking-dark bg-white/[0.035] backdrop-blur-sm border border-white/15 p-6 sm:p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Check-in */}
            <div className="flex flex-col gap-3">
              <label
                className="text-xs tracking-[0.2em] text-white/50 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                Nhận Phòng
              </label>
              <div className="flex items-center gap-4 border-b border-white/20 pb-4 hover:border-white/40 transition-colors">
                <Calendar className="w-5 h-5 text-gold flex-shrink-0" strokeWidth={1.5} />
                <input
                  type="date"
                  name="checkin"
                  id="check-in-date"
                  className="bg-transparent text-white outline-none w-full text-sm"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex flex-col gap-3">
              <label
                className="text-xs tracking-[0.2em] text-white/50 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                Trả Phòng
              </label>
              <div className="flex items-center gap-4 border-b border-white/20 pb-4 hover:border-white/40 transition-colors">
                <Calendar className="w-5 h-5 text-gold flex-shrink-0" strokeWidth={1.5} />
                <input
                  type="date"
                  name="checkout"
                  id="check-out-date"
                  className="bg-transparent text-white outline-none w-full text-sm"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-3">
              <label
                className="text-xs tracking-[0.2em] text-white/50 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                Khách
              </label>
              <div className="flex items-center gap-4 border-b border-white/20 pb-4 hover:border-white/40 transition-colors">
                <Users className="w-5 h-5 text-gold flex-shrink-0" strokeWidth={1.5} />
                <select
                  name="guests"
                  id="guest-count"
                  className="bg-transparent text-white outline-none w-full text-sm cursor-pointer"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  <option value="1" className="bg-ink">1 Khách</option>
                  <option value="2" className="bg-ink">2 Khách</option>
                  <option value="3" className="bg-ink">3 Khách</option>
                  <option value="4" className="bg-ink">4+ Khách</option>
                </select>
              </div>
            </div>

            {/* Rooms */}
            <div className="flex flex-col gap-3">
              <label
                className="text-xs tracking-[0.2em] text-white/50 uppercase"
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                Phòng
              </label>
              <div className="flex items-center gap-4 border-b border-white/20 pb-4 hover:border-white/40 transition-colors">
                <Hotel className="w-5 h-5 text-gold flex-shrink-0" strokeWidth={1.5} />
                <select
                  name="rooms"
                  id="room-count"
                  className="bg-transparent text-white outline-none w-full text-sm cursor-pointer"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  <option value="1" className="bg-ink">1 Phòng</option>
                  <option value="2" className="bg-ink">2 Phòng</option>
                  <option value="3" className="bg-ink">3+ Phòng</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="check-availability-btn"
            className="w-full min-h-14 py-4 bg-gold text-ink text-xs tracking-[0.22em] transition-colors duration-300 hover:bg-white uppercase cursor-pointer"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}
          >
            TIẾP TỤC ĐẶT PHÒNG →
          </button>
        </form>

        {/* Bottom note */}
        <p
          className="text-center text-white/55 text-xs tracking-wide mt-8"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
        >
          Đặt phòng ngay hôm nay và nhận ưu đãi đặc biệt từ PHG Group
        </p>
      </div>
    </section>
  );
}
