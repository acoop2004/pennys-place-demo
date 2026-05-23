/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  features: string[];
  icon: string;
  popular?: boolean;
}

export interface Booking {
  id: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  petName: string;
  petType: 'dog' | 'cat' | 'bird' | 'other';
  petBreed?: string;
  serviceId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  specialNotes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  petName: string;
  petType: 'dog' | 'cat' | 'other';
  avatar?: string;
  text: string;
  rating: number;
  date: string;
  tag: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}
