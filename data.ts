/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'drop_in',
    name: 'Drop-In Feed & Play',
    description: 'Perfect for cats, independent dogs, or senior pets. We cover feeding, fresh water, clean litter boxes, backyard playtime, and plenty of head-scratches.',
    price: 25,
    unit: 'visit (30 mins)',
    features: [
      'Fresh feeding & water refill',
      'Litter box scoop / backyard cleanup',
      'Administration of basic medicine',
      'Detailed photo and SMS updates',
      'Mail collection & plant watering'
    ],
    icon: 'Sparkles',
    popular: false
  },
  {
    id: 'dog_walk',
    name: 'Neighborhood Walks',
    description: 'We keep your dog active and happy. Energetic, customized 30-minute walks around the block to burn energy, practice loose-leash walking, and sniffing.',
    price: 22,
    unit: 'walk (30 mins)',
    features: [
      'Paced 30-minute outdoor exploration',
      'Paw wipe & cooling water refresh',
      'Basic leash manners practice',
      'GPS track maps and pup status report',
      'Complimentary treats (with owner approval)'
    ],
    icon: 'Footprints',
    popular: true
  },
  {
    id: 'overnight_sitting',
    name: 'Overnight House Sitting',
    description: 'The luxury option. A trusted pet care professional stays at your house overnight, keeping your pets comfy in their native environment while safeguarding your home.',
    price: 85,
    unit: 'night',
    features: [
      'Full 12+ hour overnight care',
      'Morning & evening walk included',
      'Continuous companionship and snuggles',
      'Full house-sitting (mail, bins, security)',
      'No disruption to pet routines'
    ],
    icon: 'Home',
    popular: true
  },
  {
    id: 'pet_daycare',
    name: 'Cozy Pet Daycare',
    description: 'Drop your fur baby at our cozy, pet-proofed daycare home. Perfect for social dogs who thrive on continuous play, affection, and interactive routines.',
    price: 45,
    unit: 'day',
    features: [
      'Fenced-in yard and safe open play areas',
      'Constant human eyes & active TLC',
      'Staggered walks and designated nap-times',
      'Socializing with small friendly playgroups',
      'Drop-off & pick-up flexibility'
    ],
    icon: 'HeartHandshake',
    popular: false
  },
  {
    id: 'pet_taxi',
    name: 'Pet Taxi & Errands',
    description: 'Safe and secure transport for your companion. Great for vet runs, professional grooming visits, or food and prescription pickups.',
    price: 35,
    unit: 'one-way trip',
    features: [
      'Secure crash-tested travel crates/belts',
      'Timely pick-up & careful transit',
      'Waiting services available (extra hourly)',
      'Immediate handover updates with staff',
      'Supplies delivery straight to door'
    ],
    icon: 'Car',
    popular: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Jeana Matthews',
    petName: 'Trouble Maker & Friends',
    petType: 'dog',
    text: 'My dogs love to go stay over when we go away! Ami takes such great care of them, even my trouble maker who will eat any and all food in the house if you’re not watching! She always sends me pleasant updates with pictures, so I can see how happy they are. I love that she takes them overnight so they don’t have to sleep alone when I travel. Penny’s Place is our go to home away from home! ❤️',
    rating: 5,
    date: 'May 12, 2026',
    tag: 'Overnight Sitting'
  },
  {
    id: 't2',
    author: 'Jessa Browslayer',
    petName: 'My Dog',
    petType: 'dog',
    text: 'Best dog walker and sitter ever, I highly recommend her! Amy is truly a dog whisperer! 5 stars ⭐️',
    rating: 5,
    date: 'May 15, 2026',
    tag: 'Dog Walking'
  },
  {
    id: 't3',
    author: 'Robin Knapp',
    petName: 'My Cat',
    petType: 'cat',
    text: 'Ami is so amazing while I was away she came to my house and helped me with my cat feed her played with her my cat absolutely loved her. And so did I would 100% recommend anyone who is looking for help to get in touch with her. She has a kind soul and is amazing with animals.❤️',
    rating: 5,
    date: 'May 18, 2026',
    tag: 'Drop-In Visits'
  },
  {
    id: 't4',
    author: 'Lauren Millard',
    petName: 'My Dog',
    petType: 'dog',
    text: 'There is no one in this world I would trust more with my dog than Ami and Penny’s Place. Ami is kind, compassionate, professional, creative, energetic, responsible and respectful. ⭐️⭐️⭐️⭐️⭐️ 10/10 A+ pet care !!',
    rating: 5,
    date: 'May 20, 2026',
    tag: 'Pet Care'
  }
];

export const FAQS = [
  {
    q: 'How do you structure the Meet & Greet?',
    a: 'We offer a complimentary 30-minute Meet & Greet in your home before booking first-time services. This allows us to meet your pet, understand their personality, map out schedules, receive key handovers, and ensure it’s the perfect fit.'
  },
  {
    q: 'Are you insured and bonded?',
    a: 'Absolutely! Penny’s Place Pet Sitting is fully insured and bonded under comprehensive commercial pet sitting liability policies, ensuring maximum security and protection for your pets and home.'
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We offer full refunds or booking credits for cancellations requested at least 48 hours prior to service start. Within 48 hours, there is a 50% cancellation fee to compensate our team’s schedule blocking.'
  },
  {
    q: 'How do I hand over house keys or entry codes?',
    a: 'During our pre-service Meet & Greet, you can share digital garage codes, secure key safes, or a manual lockbox. We treat home vault details with absolute confidentiality and double-check security upon each exit.'
  }
];
