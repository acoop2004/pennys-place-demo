/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight, Sparkles, User, Info, Trash2, CalendarDays, Smartphone, Mail, Heart } from 'lucide-react';
import { Service, Booking } from '../types';
import { SERVICES } from '../data';

interface BookingCalendarProps {
  selectedServiceId: string;
  onServiceSelect: (id: string) => void;
}

export default function BookingCalendar({ selectedServiceId, onServiceSelect }: BookingCalendarProps) {
  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  
  // Form State
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<'dog' | 'cat' | 'bird' | 'other'>('dog');
  const [petBreed, setPetBreed] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'new' | 'list'>('new');
  
  // App bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Load bookings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('pennys_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse stored bookings', e);
    }
  }, []);

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('pennys_bookings', JSON.stringify(newBookings));
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  // Handle date cell clicks
  const handleDateClick = (dayDate: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Do not allow picking past dates
    if (dayDate < today) return;

    if (!startDate || (startDate && endDate)) {
      setStartDate(dayDate);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (dayDate < startDate) {
        setStartDate(dayDate);
      } else {
        setEndDate(dayDate);
      }
    }
  };

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  // Calculate duration and dynamic price estimation
  const getDaysCount = () => {
    if (!startDate) return 0;
    if (!endDate) return 1; // single day
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const getEstimatedPrice = () => {
    const days = getDaysCount();
    if (days === 0) return 0;
    return activeService.price * days;
  };

  const isSelected = (dayDate: Date) => {
    if (startDate && startDate.toDateString() === dayDate.toDateString()) return true;
    if (endDate && endDate.toDateString() === dayDate.toDateString()) return true;
    return false;
  };

  const isInRange = (dayDate: Date) => {
    if (!startDate || !endDate) return false;
    return dayDate > startDate && dayDate < endDate;
  };

  const isToday = (dayDate: Date) => {
    const today = new Date();
    return (
      dayDate.getDate() === today.getDate() &&
      dayDate.getMonth() === today.getMonth() &&
      dayDate.getFullYear() === today.getFullYear()
    );
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) {
      setErrorMsg('Please select a date on the calendar first.');
      return;
    }
    setErrorMsg('');

    const bookingId = 'PB-' + Math.floor(100000 + Math.random() * 900000);
    const newBooking: Booking = {
      id: bookingId,
      ownerName,
      ownerEmail,
      ownerPhone,
      petName,
      petType,
      petBreed: petBreed || undefined,
      serviceId: activeService.id,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate ? endDate.toISOString().split('T')[0] : startDate.toISOString().split('T')[0],
      totalPrice: getEstimatedPrice(),
      specialNotes: specialNotes || undefined,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const updatedBookings = [newBooking, ...bookings];
    saveBookings(updatedBookings);
    setSuccessBooking(newBooking);
    
    // Clear Form React State
    setOwnerName('');
    setOwnerEmail('');
    setOwnerPhone('');
    setPetName('');
    setPetBreed('');
    setSpecialNotes('');
    setStartDate(null);
    setEndDate(null);
  };

  const cancelBooking = (id: string) => {
    if (confirm('Are you sure you want to cancel this booking request?')) {
      const updatedBookings = bookings.map(b => 
        b.id === id ? { ...b, status: 'cancelled' as const } : b
      );
      saveBookings(updatedBookings);
    }
  };

  // Calendar render helpers
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayIndex = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Cells array builder
  const cells: (Date | null)[] = [];
  // Leading blanks
  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(null);
  }
  // Days of month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), d));
  }

  return (
    <div className="bg-white rounded-[2rem] border border-stone-200/90 shadow-sm overflow-hidden" id="booking_dashboard">
      {/* Navigation tabs */}
      <div className="flex border-b border-stone-200/60 bg-bento-cream/50">
        <button
          onClick={() => { setActiveTab('new'); setSuccessBooking(null); }}
          className={`flex-1 py-4 text-center text-xs font-extrabold uppercase tracking-wider transition-colors duration-150 flex items-center justify-center gap-2 ${
            activeTab === 'new'
              ? 'text-bento-dark bg-bento-lightgreen/30 border-b-2 border-bento-green'
              : 'text-bento-olive hover:text-bento-dark bg-transparent'
          }`}
          id="tab_new_booking"
        >
          <CalendarDays className="w-4 h-4 text-bento-green" />
          Request a Booking
        </button>
        <button
          onClick={() => { setActiveTab('list'); setSuccessBooking(null); }}
          className={`flex-1 py-4 text-center text-xs font-extrabold uppercase tracking-wider transition-colors duration-150 flex items-center justify-center gap-2 relative ${
            activeTab === 'list'
              ? 'text-bento-dark bg-bento-lightgreen/30 border-b-2 border-bento-green'
              : 'text-bento-olive hover:text-bento-dark bg-transparent'
          }`}
          id="tab_my_appointments"
        >
          <Calendar className="w-4 h-4 text-bento-green" />
          My Booking Requests
          {bookings.length > 0 && (
            <span className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-bento-green text-white font-semibold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
              {bookings.length}
            </span>
          )}
        </button>
      </div>

      <div className="p-6 md:p-8">
        {activeTab === 'new' ? (
          <div>
            {successBooking ? (
              <div className="text-center py-8 px-4" id="booking_success_screen">
                <div className="w-16 h-16 bg-bento-lightgreen/30 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#CCD5AE]/40">
                  <CheckCircle2 className="w-8 h-8 text-bento-green animate-bounce" />
                </div>
                <h3 className="text-2xl font-display font-extrabold text-bento-dark mb-2">Booking Request Sent!</h3>
                <p className="text-bento-olive max-w-md mx-auto mb-6 text-sm">
                  Thanks, <span className="font-semibold text-bento-dark">{successBooking.ownerName}</span>! Your request has been logged. Penny’s Place will reach out to you within 2-4 hours to schedule your free home Meet & Greet first!
                </p>

                {/* Receipt Card style */}
                <div className="bg-bento-cream border border-stone-200 rounded-3xl max-w-md mx-auto p-6 text-left mb-6 relative shadow-sm">
                  <span className="absolute top-4 right-4 text-[10px] font-mono bg-bento-lightgreen text-bento-dark px-2.5 py-0.5 rounded-full font-bold">
                    {successBooking.status.toUpperCase()}
                  </span>
                  <div className="border-b border-dashed border-stone-200 pb-3 mb-3 text-xs text-bento-olive font-mono">
                    ID: {successBooking.id}
                  </div>
                  <div className="space-y-2 text-xs text-bento-dark">
                    <p><strong className="text-bento-dark">Pet Name:</strong> {successBooking.petName} ({successBooking.petType.toUpperCase()})</p>
                    <p><strong className="text-bento-dark">Requested Service:</strong> {SERVICES.find((s) => s.id === successBooking.serviceId)?.name}</p>
                    <p><strong className="text-bento-dark">Dates:</strong> {successBooking.startDate} to {successBooking.endDate}</p>
                    <p className="text-sm pt-2 border-t border-stone-200 text-bento-green font-bold">
                      Estimated Cost: ${successBooking.totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => { setSuccessBooking(null); }}
                    className="bg-bento-green hover:bg-bento-green/90 text-white px-6 py-3 rounded-2xl font-bold uppercase text-[11px] tracking-wide transition-colors"
                    id="btn_book_another"
                  >
                    Request Another Date
                  </button>
                  <button
                    onClick={() => { setActiveTab('list'); setSuccessBooking(null); }}
                    className="bg-bento-cream hover:bg-bento-lightgreen/20 text-bento-dark border border-stone-300 px-6 py-3 rounded-2xl font-bold uppercase text-[11px] tracking-wide transition-colors"
                    id="btn_view_sent_requests"
                  >
                    View All My Requests
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div>
                  <h3 className="text-lg font-display font-extrabold text-bento-dark mb-1">Schedule Custom Pet Care</h3>
                  <p className="text-bento-olive text-xs">Please follow step 1 to select dates first, then complete the details form to lock in your estimation.</p>
                </div>

                {/* STEP 1: Interactive Date Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-bento-dark flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-lg bg-bento-green text-white font-extrabold text-xs flex items-center justify-center">1</span>
                    Select Dates on the Calendar
                  </label>
                  
                  <div className="bg-bento-cream border border-stone-200 p-4 rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <button
                        type="button"
                        onClick={prevMonth}
                        className="p-1.5 rounded-xl hover:bg-bento-lightgreen/45 text-bento-dark transition-colors"
                        id="btn_prev_month"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <h4 className="font-display font-extrabold text-bento-dark text-base">{monthName}</h4>
                      <button
                        type="button"
                        onClick={nextMonth}
                        className="p-1.5 rounded-xl hover:bg-bento-lightgreen/45 text-bento-dark transition-colors"
                        id="btn_next_month"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Week Header */}
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-bento-olive/80 pb-2 border-b border-stone-200 mb-2">
                      {weekDays.map(wd => (
                        <div key={wd} className="py-1">{wd}</div>
                      ))}
                    </div>

                    {/* Month grid */}
                    <div className="grid grid-cols-7 gap-1">
                      {cells.map((cell, idx) => {
                        if (!cell) {
                          return <div key={`empty-${idx}`} />;
                        }

                        const selected = isSelected(cell);
                        const rng = isInRange(cell);
                        const today = isToday(cell);
                        const past = cell < new Date(new Date().setHours(0, 0, 0, 0));

                        return (
                           <button
                            key={cell.toISOString()}
                            type="button"
                            onClick={() => handleDateClick(cell)}
                            disabled={past}
                            className={`py-2 text-xs font-bold rounded-xl transition-all relative ${
                              past
                                ? 'text-stone-300 cursor-not-allowed bg-transparent'
                                : selected
                                ? 'bg-bento-green text-white shadow-sm shadow-bento-green/20 border-bento-green scale-105 z-10'
                                : rng
                                ? 'bg-bento-lightgreen/50 text-bento-dark'
                                : 'text-bento-dark hover:bg-bento-lightgreen/30'
                            }`}
                            title={cell.toDateString()}
                          >
                            <span>{cell.getDate()}</span>
                            {today && !selected && (
                              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#D4A373] rounded-full" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-[11px] text-bento-olive justify-center">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-bento-green rounded-md" /> Selected Date (Start/End)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-bento-lightgreen/50 rounded-md" /> In-Range Dates
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <span className="w-2.5 h-2.5 border border-[#D4A373] bg-[#D4A373] rounded-full" /> Today
                    </span>
                  </div>
                </div>

                {/* STEP 2: Choose Service */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center">2</span>
                    Select Care Service
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {SERVICES.map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => onServiceSelect(srv.id)}
                        className={`p-4 rounded-2xl text-left border transition-all ${
                          selectedServiceId === srv.id
                            ? 'bg-bento-lightgreen/30 border-2 border-bento-green shadow-sm'
                            : 'bg-white border-stone-200/90 hover:border-bento-sage'
                        }`}
                        id={`btn_service_select_${srv.id}`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-display font-bold text-[#1A3A3A] text-[13px] line-clamp-1">{srv.name}</span>
                          {selectedServiceId === srv.id && <Sparkles className="w-3.5 h-3.5 text-bento-green shrink-0 animate-pulse" />}
                        </div>
                        <p className="text-xs font-bold text-bento-green font-mono">${srv.price} / {srv.unit.split(' ')[0]}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dynamic Price Display */}
                <div className="bg-bento-lightgreen/20 border border-[#CCD5AE]/50 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] text-bento-green font-extrabold uppercase tracking-widest">Estimated Care Price Quote</p>
                    <div className="text-xs text-bento-olive mt-1 leading-relaxed">
                      {startDate ? (
                        <span>
                          Selected Date range: <strong className="text-bento-dark">{startDate.toLocaleDateString()}</strong> 
                          {endDate ? ` to ` : ''}
                          {endDate ? <strong className="text-bento-dark">{endDate.toLocaleDateString()}</strong> : ''} 
                          ({getDaysCount()} {getDaysCount() === 1 ? 'day' : 'days'})
                        </span>
                      ) : (
                        <span className="text-bento-green font-medium">Choose calendar dates above to compute estimation</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-3xl font-display font-extrabold text-bento-dark">${getEstimatedPrice()}</span>
                    <span className="text-[10px] text-bento-olive uppercase tracking-wider block font-bold mt-0.5">Estimated Invoice</span>
                  </div>
                </div>

                {/* STEP 3: Complete Owner & Pet details */}
                <div className="space-y-4 pt-1">
                  <label className="block text-sm font-semibold text-bento-dark flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-lg bg-bento-green text-white font-extrabold text-xs flex items-center justify-center">3</span>
                    Review details & Submit request
                  </label>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Owner Details */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-extrabold text-bento-green uppercase tracking-wider">Owner Contact Info</h4>
                      
                      <div>
                        <input
                          type="text"
                          required
                          value={ownerName}
                          onChange={(e) => setOwnerName(e.target.value)}
                          placeholder="Your Full Name"
                          className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="email"
                          required
                          value={ownerEmail}
                          onChange={(e) => setOwnerEmail(e.target.value)}
                          placeholder="Email Address"
                          className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                        />
                        <input
                          type="tel"
                          required
                          value={ownerPhone}
                          onChange={(e) => setOwnerPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                        />
                      </div>
                    </div>

                    {/* Pet Details */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-extrabold text-bento-green uppercase tracking-wider">Pet Information</h4>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={petName}
                          onChange={(e) => setPetName(e.target.value)}
                          placeholder="Pet's Name"
                          className="flex-1 px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                        />
                        <select
                          value={petType}
                          onChange={(e: any) => setPetType(e.target.value)}
                          className="bg-white px-3 py-3 rounded-2xl border border-stone-200 text-xs font-bold text-bento-dark focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all cursor-pointer"
                        >
                          <option value="dog">🐶 Dog</option>
                          <option value="cat">🐱 Cat</option>
                          <option value="bird">🦜 Bird</option>
                          <option value="other">🐾 Other</option>
                        </select>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={petBreed}
                          onChange={(e) => setPetBreed(e.target.value)}
                          placeholder="Breed / Breed Mix (Optional)"
                          className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <textarea
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="Special instructions, dietary needs, medical notes, or behaviors we should know about..."
                      rows={2}
                      className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-bold text-red-700 flex items-center gap-1.5 bg-red-50 p-3 rounded-xl border border-red-100 shadow-sm animate-pulse">
                      <Info className="w-4 h-4 text-red-500 shrink-0" />
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-bento-dark hover:bg-bento-dark/95 text-white font-extrabold uppercase text-xs tracking-wider py-4 rounded-2xl transition-all duration-150 shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                    id="btn_request_booking_submit"
                  >
                    Send Booking Request & Estimated Quote
                  </button>

                  <div className="flex justify-center items-center gap-1.5 text-[10px] text-bento-olive/90 font-medium">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
                    <span>Protected & fully covered under our comprehensive pet sitting liability policy.</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-6" id="bookings_list_container">
            <div>
              <h3 className="text-lg font-display font-extrabold text-bento-dark mb-1">Your Booking Requests</h3>
              <p className="text-bento-olive text-xs">All requests are stored locally on your browser. Our scheduler will review these to approve.</p>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-12 bg-bento-cream/40 border border-dashed border-[#CCD5AE]/60 rounded-3xl p-6">
                <Calendar className="w-10 h-10 text-[#CCD5AE] mx-auto mb-3" />
                <p className="text-bento-dark font-display font-extrabold text-sm mb-1">No requests made yet.</p>
                <p className="text-bento-olive text-xs mb-5">Select the first tab above to schedule your pet’s next cozy sitting visit or walk!</p>
                <button
                  onClick={() => setActiveTab('new')}
                  className="bg-bento-green text-white font-bold uppercase text-[10px] tracking-wider px-5 py-2.5 rounded-xl hover:bg-bento-green/90 transition shadow-sm cursor-pointer"
                >
                  Create Booking
                </button>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {bookings.map((booking) => {
                  const srv = SERVICES.find((s) => s.id === booking.serviceId);
                  return (
                    <div 
                      key={booking.id} 
                      className={`border rounded-2xl p-5 relative transition-all ${
                        booking.status === 'cancelled' 
                          ? 'border-stone-200 bg-stone-50/50 opacity-70' 
                          : 'border-[#CCD5AE]/50 bg-bento-cream/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3 border-b border-stone-200/50 pb-3">
                        <div>
                          <span className="text-[10px] bg-bento-lightgreen text-bento-dark px-2 py-0.5 rounded-full font-mono font-extrabold">
                            {booking.id}
                          </span>
                          <h4 className="text-base font-display font-extrabold text-bento-dark mt-1.5 flex items-center gap-1.5">
                            {booking.petName} 
                            <span className="text-xs font-medium text-bento-olive">({booking.petType.toUpperCase()})</span>
                          </h4>
                          <p className="text-xs font-extrabold text-bento-green mt-0.5">{srv?.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] px-2.5 py-1 rounded-full font-extrabold uppercase border ${
                            booking.status === 'confirmed'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : booking.status === 'cancelled'
                              ? 'bg-stone-100 text-stone-600 border-stone-200'
                              : 'bg-bento-lightgreen text-bento-dark border-[#CCD5AE]/60'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-bento-olive mb-4">
                        <div>
                          <strong className="block text-bento-dark font-extrabold uppercase text-[9px] tracking-wider mb-0.5">Service Schedule</strong>
                          {booking.startDate === booking.endDate 
                            ? booking.startDate 
                            : `${booking.startDate} to ${booking.endDate}`}
                        </div>
                        <div>
                          <strong className="block text-bento-dark font-extrabold uppercase text-[9px] tracking-wider mb-0.5">Contact Details</strong>
                          {booking.ownerEmail} <br />
                          {booking.ownerPhone}
                        </div>
                        <div>
                          <strong className="block text-bento-dark font-extrabold uppercase text-[9px] tracking-wider mb-0.5">Estimated Invoice</strong>
                          <span className="text-sm font-display font-extrabold text-bento-dark">${booking.totalPrice}</span>
                        </div>
                      </div>

                      {booking.specialNotes && (
                        <div className="bg-white/80 p-2.5 rounded-xl border border-stone-200/50 text-[11px] text-bento-olive mb-4">
                          <strong className="text-bento-dark font-extrabold">Special Notes: </strong>
                          {booking.specialNotes}
                        </div>
                      )}

                      {booking.status !== 'cancelled' && (
                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="text-red-600 hover:text-red-700 flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                            id={`btn_cancel_booking_${booking.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Cancel Request
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
