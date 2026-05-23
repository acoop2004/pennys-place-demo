/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, CheckCircle, HelpCircle, Phone, Mail, Clock } from 'lucide-react';
import { ContactSubmission } from '../types';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const submissionId = 'SUB-' + Date.now();
    const newSubmission: ContactSubmission = {
      id: submissionId,
      name,
      email,
      phone: phone || undefined,
      message,
      createdAt: new Date().toISOString()
    };

    // Save submission locally for audit/simulation purpose
    try {
      const existing = localStorage.getItem('pennys_contacts');
      const contacts = existing ? JSON.parse(existing) : [];
      contacts.push(newSubmission);
      localStorage.setItem('pennys_contacts', JSON.stringify(contacts));
    } catch (err) {
      console.error(err);
    }

    setIsSubmitted(true);
    
    // Reset React data fields
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-white rounded-[2rem] border border-stone-200 shadow-sm overflow-hidden" id="contact_panel">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* Help Column */}
        <div className="lg:col-span-2 bg-gradient-to-br from-bento-dark to-bento-green text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-display font-extrabold mb-3">Get in Touch</h3>
            <p className="text-[#E9EDC9]/85 text-sm leading-relaxed mb-8">
              Have special requirements, complex pet medication schedules, or simply want to ask a question before scheduling? We are always here to chat!
            </p>

            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#E9EDC9] mt-0.5 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] text-[#CCD5AE] uppercase font-bold tracking-wider">Call or text</h4>
                  <p className="text-base font-display font-bold mt-0.5 hover:text-[#E9EDC9] transition-colors">
                    <a href="tel:7323302365">(732) 330-2365</a>
                  </p>
                </div>
              </div>



              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#E9EDC9] mt-0.5 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] text-[#CCD5AE] uppercase font-bold tracking-wider">Business Hours</h4>
                  <p className="text-xs font-semibold mt-0.5 text-[#E9EDC9]/95 leading-relaxed">
                    Daily care: 7:00 AM – 9:00 PM <br />
                    Overnights: 24 / 7 Cozy Care
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/15 text-[10px] text-[#FAF9F6]/50 uppercase tracking-wider">
            © Penny’s Place Pet Sitting LLC. Fully insured & licensed.
          </div>
        </div>

        {/* Input Column */}
        <div className="lg:col-span-3 p-8 md:p-10">
          {isSubmitted ? (
            <div className="h-full flex flex-col justify-center items-center text-center py-10" id="contact_success_state">
              <div className="w-14 h-14 bg-bento-lightgreen/30 rounded-2xl flex items-center justify-center mb-4 border border-[#CCD5AE]/40">
                <CheckCircle className="w-6 h-6 text-bento-green animate-pulse" />
              </div>
              <h3 className="text-xl font-display font-extrabold text-bento-dark mb-2">Message Received!</h3>
              <p className="text-bento-olive text-sm max-w-sm mb-6 leading-relaxed">
                Thank you for reaching out. Our team reads every message personally and will respond via text or email within a few hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-bento-green hover:bg-bento-green/90 text-white text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-colors shadow-sm cursor-pointer"
                id="btn_submit_another_enquiry"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h4 className="text-lg font-display font-extrabold text-bento-dark mb-1">Direct Message</h4>
                <p className="text-bento-olive text-xs">Drop us a line and we’ll get back to you promptly.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-bento-dark mb-1.5">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-bento-dark mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sarah@example.com"
                    className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-bento-dark mb-1.5">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. (555) 000-0000"
                    className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-bento-dark mb-1.5">How Can We Help Your Pets?</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your request, mention your pets, or list any questions you have for our team..."
                  className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-xs text-bento-dark bg-bento-cream/20 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-bento-green/30 focus:border-bento-green transition-all shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-bento-dark hover:bg-bento-dark/95 text-white font-extrabold uppercase text-xs tracking-wider py-4 rounded-2xl transition-all duration-150 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-[0.99]"
                id="btn_submit_contact_form"
              >
                <Send className="w-3.5 h-3.5" /> Send Direct Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
