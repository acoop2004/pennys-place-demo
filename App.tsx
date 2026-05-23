/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  Star, 
  ShieldCheck, 
  PhoneCall, 
  ChevronDown, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  Calendar,
  Sparkles, 
  Instagram, 
  MessageSquare,
  Facebook
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS } from './data';
import ServiceCard from './components/ServiceCard';
import BookingCalendar from './components/BookingCalendar';
import ContactForm from './components/ContactForm';
import heroImg from './assets/images/pennys_place_hero_1779409533348.png';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState('overnight_sitting');
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
    const element = document.getElementById('booking_section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index: number) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-bento-cream font-sans text-bento-dark antialiased selection:bg-bento-lightgreen selection:text-bento-dark">
      
      {/* Sticky Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/50 shadow-sm transition-all" id="main_navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-bento-green flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-150">
              <Heart className="w-4.5 h-4.5 fill-white" />
            </div>
            <div>
              <span className="font-display font-black text-lg text-bento-dark tracking-tight block leading-none">
                Penny’s Place
              </span>
              <span className="text-[9px] text-bento-green font-extrabold uppercase tracking-widest block mt-1">
                Pet Sitting
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6.5 text-[11px] font-extrabold uppercase tracking-wider text-bento-olive">
            <a href="#services_section" className="hover:text-bento-dark transition-colors">Our Services</a>
            <a href="#google_listing_section" className="hover:text-bento-dark transition-colors">Location</a>
            <a href="#testimonials_section" className="hover:text-bento-dark transition-colors">Testimonials</a>
            <a href="#faq_section" className="hover:text-bento-dark transition-colors">FAQ</a>
            <a href="#contact_section" className="hover:text-bento-dark transition-colors">Contact</a>
          </nav>

          {/* CTA Header Actions */}
          <div className="flex items-center gap-2.5">
            <a 
              href="tel:7323302365" 
              className="hidden lg:flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-bento-dark bg-bento-cream border border-stone-200 px-3.5 py-2.5 rounded-2xl hover:bg-bento-lightgreen/30 transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-bento-green" />
              <span>(732) 330-2365</span>
            </a>
            <a 
              href="#booking_section" 
              className="bg-bento-dark hover:bg-[#254C4C] text-white font-extrabold text-[10px] uppercase tracking-wider px-5 py-2.5 rounded-2xl transition-all active:scale-[0.98] shadow-sm inline-flex items-center gap-1.5"
              id="header_book_now_cta"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-3 h-3 text-[#E9EDC9]" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Segment */}
      <section className="relative overflow-hidden pt-6 pb-12 md:py-16 bg-gradient-to-b from-bento-lightgreen/15 to-transparent" id="hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-bento-lightgreen/75 text-bento-dark border border-[#CCD5AE]/40 px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-widest">
                <Star className="w-3 h-3 text-bento-green fill-bento-green" />
                <span>Premier choice for loving local care</span>
              </div>
              
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-5.5xl text-bento-dark tracking-tight leading-[1.08]">
                Warm, Trustworthy Care <br className="hidden sm:inline" />
                <span className="text-bento-green">
                  for Your Furry Family.
                </span>
              </h1>

              <p className="text-bento-olive text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Penny’s Place Pet Sitting provides loving play visits, active neighborhood walks, and cozy overnight home sitting. We mirror your warm home routines to keep your cats and dogs secure, calm, and deeply loved while you're away.
              </p>

              {/* Badges / Bento highlights */}
              <div className="grid grid-cols-3 gap-2.5 max-w-lg mx-auto lg:mx-0 pt-1">
                <div className="bg-white p-3 rounded-2xl border border-stone-200/90 flex items-center gap-2 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-bento-green shrink-0" />
                  <span className="text-[10px] font-bold text-bento-dark leading-tight uppercase tracking-wide">Fully Insured</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-stone-200/90 flex items-center gap-2 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-[#D4A373] fill-[#D4A373] shrink-0" />
                  <span className="text-[10px] font-bold text-bento-dark leading-tight uppercase tracking-wide">5.0 Star Rated</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-stone-200/90 flex items-center gap-2 shadow-sm">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
                  <span className="text-[10px] font-bold text-bento-dark leading-tight uppercase tracking-wide">Loving TLC</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                <a 
                  href="#booking_section" 
                  className="bg-bento-green hover:bg-bento-green/95 text-white font-extrabold uppercase text-xs tracking-wider px-7 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98]"
                >
                  <Calendar className="w-4.5 h-4.5 text-[#E9EDC9]" />
                  <span>Choose Dates & Book</span>
                </a>
                <a 
                  href="#services_section" 
                  className="bg-white hover:bg-bento-cream text-bento-dark border border-stone-300 font-extrabold uppercase text-xs tracking-wider px-7 py-3.5 rounded-2xl inline-flex items-center justify-center transition-colors shadow-sm"
                >
                  <span>Explore Services</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Hero Card Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="absolute -top-4 -left-4 w-60 h-60 bg-bento-lightgreen/20 rounded-full mix-blend-multiply filter blur-2xl opacity-60 -z-10" />
                <div className="absolute -bottom-6 -right-4 w-60 h-60 bg-[#FEFAE0]/35 rounded-full mix-blend-multiply filter blur-2xl opacity-60 -z-10" />

                {/* Primary Hero image of dogs and cat generated */}
                <div className="relative rounded-[2rem] overflow-hidden border border-stone-200 shadow-lg bg-white p-2.5 aspect-square w-full">
                  <img
                    src={heroImg}
                    alt="Happy pets waiting for pet sitting"
                    className="w-full h-full rounded-[1.5rem] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Testimonial preview overlay */}
                  <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-md border border-stone-200/50">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-0.5 text-[#D4A373]">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-[#D4A373]" />
                        ))}
                      </div>
                      <span className="text-[10px] font-extrabold text-bento-green uppercase tracking-wider">Lauren M.</span>
                    </div>
                    <p className="text-xs text-bento-olive italic leading-relaxed">"There is no one in this world I would trust more with my dog than Ami and Penny’s Place. Ami is kind, compassionate, professional, and respectful."</p>
                  </div>
                </div>

                {/* Serving floating sticker */}
                <div className="absolute -top-3 -right-2 bg-bento-dark text-white font-extrabold text-[9px] uppercase tracking-wider px-3.5 py-2 rounded-xl shadow-md border border-bento-green flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#E9EDC9]" />
                  <span>Licensed & Insured</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Google Business Profile Showcase Block */}
      <section className="bg-white/45 py-10 border-y border-stone-200/60" id="google_listing_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2rem] border border-stone-200 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-bento-lightgreen/30 text-bento-green shrink-0">
                <MapPin className="w-6 h-6 border-0" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] bg-bento-lightgreen text-bento-dark font-mono font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Official Google Listing Info
                </span>
                <h2 className="text-lg md:text-xl font-display font-extrabold text-bento-dark mt-1">
                  Penny’s Place Pet Sitting LLC
                </h2>
                <p className="text-xs text-bento-olive max-w-lg leading-relaxed font-medium">
                  Check out our official business listing on Google Maps. Read verified 5-star pet parent reviews, get direct driving directions, or bookmark us for easy local access.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto shrink-0">
              <a 
                href="https://maps.app.goo.gl/nSHV3CBAcrvk1ceR6" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-bento-green hover:bg-bento-green/90 text-white font-extrabold uppercase text-xs tracking-wider px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm transition-all"
                id="btn_visit_google_listing"
              >
                <Star className="w-3.5 h-3.5 fill-white text-white" />
                <span>Visit Google Maps Listing</span>
              </a>
              <a 
                href="#contact_section" 
                className="bg-white hover:bg-bento-cream text-bento-dark font-extrabold uppercase text-xs tracking-wider px-6 py-3 rounded-xl border border-stone-300 inline-flex items-center justify-center transition-colors"
              >
                <span>Inquire Region Coverage</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services and Pricing segment */}
      <section className="py-16 md:py-20" id="services_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-medium">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-[10px] bg-bento-lightgreen text-bento-dark font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Transparent Care Plans & Pricing
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-bento-dark tracking-tight leading-tight">
              Honest Rates for Exceptional Care
            </h2>
            <p className="text-bento-olive text-xs leading-relaxed max-w-md mx-auto">
              No hidden fees, no holiday markups. Choose a customized option or click a service to load it into our live booking estimative quote scheduler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <ServiceCard
                key={srv.id}
                service={srv}
                selected={selectedServiceId === srv.id}
                onSelect={handleSelectService}
              />
            ))}
          </div>

          {/* Complimentary Meet & Greet Notice card in Bento Style */}
          <div className="mt-8 max-w-2xl mx-auto bg-white rounded-2xl border border-stone-200 p-5 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-bento-lightgreen/40 text-bento-dark flex items-center justify-center shrink-0 font-display font-extrabold text-base">
              ★
            </div>
            <div className="text-center sm:text-left space-y-0.5">
              <h4 className="font-display font-extrabold text-bento-dark text-sm">Always Includes a free Meet & Greet!</h4>
              <p className="text-xs text-bento-olive leading-relaxed">We always spend 30 minutes in your home for free to learn your routines, receive door keys, and double check that your furry companion is fully comfortable first.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Booking Calendar segment */}
      <section className="py-16 md:py-20 bg-white border-t border-stone-200" id="booking_section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] bg-bento-lightgreen text-bento-dark font-extrabold px-3 py-1 rounded-full tracking-widest uppercase">
              Check Schedules & Pre-book
            </span>
            <h2 className="font-display font-black text-3xl text-bento-dark tracking-tight">
              Book Your Sitter Today
            </h2>
            <p className="text-bento-olive text-xs leading-relaxed">
              Formulate your visits range, see automatic price estimations, and send booking requests instantly to our team.
            </p>
          </div>

          <BookingCalendar 
            selectedServiceId={selectedServiceId}
            onServiceSelect={(id) => setSelectedServiceId(id)}
          />

        </div>
      </section>

      {/* Customer Testimonials segment */}
      <section className="py-16 bg-bento-cream border-t border-stone-200" id="testimonials_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-[10px] bg-bento-lightgreen text-bento-dark font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">
              Google Customer Reviews
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-bento-dark tracking-tight">
              Feedback from Pet Parents
            </h2>
            <p className="text-bento-olive text-xs leading-relaxed">
              See what verified clients wrote on our Google profile. We treat every home like our own sanctuary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id} 
                className="bg-white rounded-[2rem] p-6 border border-stone-200/80 shadow-sm flex flex-col justify-between"
                id={`testimonial_card_${t.id}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-[#D4A373]">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D4A373] text-[#D4A373]" />
                      ))}
                    </div>
                    <span className="text-[9px] font-mono font-extrabold text-bento-dark bg-bento-lightgreen px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#CCD5AE]/40">
                      {t.tag}
                    </span>
                  </div>

                  <p className="text-bento-olive text-xs sm:text-sm leading-relaxed italic mb-6">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60">
                  <div>
                    <h4 className="font-display font-extrabold text-bento-dark text-sm leading-none">{t.author}</h4>
                    <p className="text-[10px] text-bento-olive mt-1">
                      Pet Parent of <strong className="text-bento-green font-extrabold">{t.petName}</strong> ({t.petType})
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof Stats Banner in Earthy Bento Colors */}
          <div className="mt-12 bg-gradient-to-br from-bento-dark to-[#254C4C] rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden shadow-md">
            <div className="absolute right-0 top-0 bottom-0 opacity-5 pointer-events-none w-1/2">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M10,50 Q25,25 40,50 T70,50" />
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5 text-center relative z-10">
              <div className="space-y-1">
                <p className="text-3xl md:text-3.5xl font-display font-black text-[#E9EDC9]">250+</p>
                <p className="text-[9px] font-extrabold text-[#FAF9F6]/60 uppercase tracking-widest leading-none">Happy Pets Served</p>
              </div>
              <div className="space-y-1 md:border-x md:border-white/10">
                <p className="text-3xl md:text-3.5xl font-display font-black text-[#E9EDC9]">1,200+</p>
                <p className="text-[9px] font-extrabold text-[#FAF9F6]/60 uppercase tracking-widest leading-none">Completed Visits & Walks</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl md:text-3.5xl font-display font-black text-[#E9EDC9]">100%</p>
                <p className="text-[9px] font-extrabold text-[#FAF9F6]/60 uppercase tracking-widest leading-none">Google 5-Star Reviews</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQs segment */}
      <section className="py-16 bg-white border-t border-stone-200" id="faq_section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] bg-bento-lightgreen text-bento-dark font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Common Questions
            </span>
            <h2 className="font-display font-black text-3xl text-bento-dark tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-bento-olive text-xs leading-relaxed max-w-md mx-auto">
              Everything you need to know about setting up scheduling with Penny’s Place.
            </p>
          </div>

          <div className="bg-bento-cream border border-stone-200 p-6 md:p-8 rounded-[2.2rem] space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = faqOpenIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="border-b border-stone-200/50 pb-3 last:border-0 last:pb-0"
                  id={`faq_block_${idx}`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left py-2 flex justify-between items-center font-bold text-bento-dark hover:text-bento-green transition-colors gap-4"
                  >
                    <span className="text-sm font-display font-extrabold">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-bento-green transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-xs sm:text-xs text-bento-olive leading-relaxed pr-6 pt-1 font-medium select-none">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Easy Contact form segment */}
      <section className="py-16 bg-bento-cream border-t border-stone-200" id="contact_section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] bg-bento-lightgreen text-bento-dark font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">
              Quick Inquiry
            </span>
            <h2 className="font-display font-black text-3xl text-bento-dark tracking-tight">
              Send an Easy Message
            </h2>
            <p className="text-bento-olive text-xs leading-relaxed">
              We’ll reply within 2 hours with customized booking scheduling info.
            </p>
          </div>

          <ContactForm />

        </div>
      </section>

      {/* Elegant minimalist footer */}
      <footer className="bg-white border-t border-stone-200 py-10 text-xs text-bento-olive" id="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-stone-200/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-bento-green flex items-center justify-center text-white shadow-sm">
                <Heart className="w-4 h-4 fill-white text-white" />
              </div>
              <span className="font-display font-black text-base text-bento-dark tracking-tight">
                Penny’s Place Pet Sitting
              </span>
            </div>
            
            <div className="flex items-center flex-wrap justify-center gap-5.5 font-bold uppercase tracking-wider text-[10px] text-bento-olive">
              <a href="https://maps.app.goo.gl/nSHV3CBAcrvk1ceR6" target="_blank" className="hover:text-bento-dark transition-colors">Google Listing</a>
              <a href="#services_section" className="hover:text-bento-dark transition-colors">Services</a>
              <a href="#booking_section" className="hover:text-bento-dark transition-colors">Book Care</a>
              <a href="#faq_section" className="hover:text-bento-dark transition-colors">FAQ</a>
            </div>

            <div className="flex items-center gap-3 text-stone-400">
              <a href="#" className="hover:text-bento-green transition-colors"><Facebook className="w-4.5 h-4.5" /></a>
              <a href="#" className="hover:text-bento-green transition-colors"><Instagram className="w-4.5 h-4.5" /></a>
              <a href="#" className="hover:text-bento-green transition-colors"><MessageSquare className="w-4.5 h-4.5" /></a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-bento-olive/75">
            <p className="text-center sm:text-left">© 2026 Penny’s Place Pet Sitting. Liability Insured & bonded.</p>
            <div className="flex gap-4">
              <span className="hover:underline cursor-pointer">Privacy</span>
              <span className="hover:underline cursor-pointer">Terms</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
