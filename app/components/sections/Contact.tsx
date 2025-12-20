'use client';

import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-16 px-4 md:px-8 lg:px-16 bg-[#01295C]">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#345077] rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="text-white mt-5">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#E04A00] to-[#FF915C] bg-clip-text text-transparent">
                Let&apos;s Talk
              </h2>
              <p className="text-gray-300 text-sm mb-8">
                Reach out to us with your queries, suggestions and applications. We&apos;d be happy to explore the next growth opportunity!
              </p>
              <div className="flex items-start gap-3">
                <svg width="24" height="23" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 flex-shrink-0">
                  <path d="M4 12V22H13" stroke="#FD7E1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20.86 8.249L12 1L1 10" stroke="#FD7E1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M23 14.817C23 17.183 19 21 19 21C19 21 15 17.183 15 14.817C15.0139 13.777 15.4458 12.7863 16.1983 12.0683C16.9507 11.3502 17.9605 10.9652 19 11C20.0395 10.9652 21.0493 11.3502 21.8017 12.0683C22.5542 12.7863 22.9861 13.777 23 14.817V14.817Z" stroke="#FD7E1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="19" cy="15" r="1" fill="url(#paint0_linear_location)"/>
                  <defs>
                    <linearGradient id="paint0_linear_location" x1="18.3359" y1="14.2027" x2="19.849" y2="15.7655" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#A83ADC"/>
                      <stop offset="1" stopColor="#FF6C1A"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div>
                  <p className="text-white text-sm">4074 Ebert Summit Suite 375</p>
                  <p className="text-white text-sm">Lake Leonardchester</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-[#1a1a5e] border ${errors.name ? 'border-red-500' : 'border-[#3d3d7a]'} rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#FF6B35]`}
                  />
                  {!formData.name && <span className="absolute left-[58px] top-1/2 -translate-y-1/2 text-[#EB5757] text-sm pointer-events-none">*</span>}
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-[#1a1a5e] border ${errors.email ? 'border-red-500' : 'border-[#3d3d7a]'} rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#FF6B35]`}
                  />
                  {!formData.email && <span className="absolute left-[56px] top-1/2 -translate-y-1/2 text-[#EB5757] text-sm pointer-events-none">*</span>}
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full bg-[#1a1a5e] border ${errors.phone ? 'border-red-500' : 'border-[#3d3d7a]'} rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#FF6B35]`}
                  />
                  {!formData.phone && <span className="absolute left-[115px] top-1/2 -translate-y-1/2 text-[#EB5757] text-sm pointer-events-none">*</span>}
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a5e] border border-[#3d3d7a] rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#FF6B35]"
                  />
                  {!formData.company && <span className="absolute left-[118px] top-1/2 -translate-y-1/2 text-[#EB5757] text-sm pointer-events-none">*</span>}
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full bg-[#1a1a5e] border ${errors.message ? 'border-red-500' : 'border-[#3d3d7a]'} rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#FF6B35]`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#E04A00] to-[#FF915C] text-white py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 text-sm"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>

                {submitStatus === 'success' && (
                  <p className="text-green-400 text-center text-sm">Message sent successfully!</p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-400 text-center text-sm">Something went wrong. Please try again.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
