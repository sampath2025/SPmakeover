import { useState } from 'react';
import { motion } from 'motion/react';
import PageTransition from './PageTransition';
import { Mail, Phone, MapPin, Instagram, Lock } from 'lucide-react';
import { Page } from '../App';

interface ContactProps {
  setPage: (page: Page) => void;
}

export default function Contact({ setPage }: ContactProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    date: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { firstName, lastName, email, date, message } = formData;
    const adminPhone = '919542067440';
    
    const whatsappMessage = `*New Inquiry from ${firstName} ${lastName}*
    
*Email:* ${email}
*Event Date:* ${date}

*Message:*
${message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${adminPhone}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4">Inquiries</h2>
          <h1 className="text-5xl md:text-6xl serif italic font-light">Get in Touch</h1>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h3 className="text-3xl serif italic mb-8">Let's create something beautiful.</h3>
            <p className="text-black/70 font-light leading-relaxed mb-12">
              Please fill out the form with details about your event, and I will get back to you within 48 hours. 
              For urgent inquiries, feel free to reach out directly via email or phone.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-black/80">
                <Mail size={20} className="text-[var(--color-gold)]" />
                <span className="font-light">DM for Bookings</span>
              </div>
              <div className="flex items-center gap-4 text-black/80">
                <Phone size={20} className="text-[var(--color-gold)]" />
                <span className="font-light">+91 9542067440</span>
              </div>
              <div className="flex items-center gap-4 text-black/80">
                <MapPin size={20} className="text-[var(--color-gold)]" />
                <span className="font-light">Nizamabad</span>
              </div>
              <div className="flex items-center gap-4 text-black/80">
                <Instagram size={20} className="text-[var(--color-gold)]" />
                <span className="font-light">@supriya_reddy_makeover</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-xs tracking-widest uppercase text-black/60">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-xs tracking-widest uppercase text-black/60">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs tracking-widest uppercase text-black/60">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="date" className="text-xs tracking-widest uppercase text-black/60">Event Date</label>
                <input 
                  type="date" 
                  id="date" 
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-[var(--color-gold)] transition-colors font-light"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs tracking-widest uppercase text-black/60">Message / Details</label>
                <textarea 
                  id="message" 
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[var(--color-ink)] text-white text-sm tracking-widest uppercase hover:bg-black/80 transition-colors duration-300 mt-4"
              >
                Send Inquiry
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-black/10 flex justify-end">
              <button 
                onClick={() => setPage('admin')}
                className="flex items-center gap-2 text-xs tracking-widest uppercase text-black/40 hover:text-[var(--color-gold)] transition-colors"
              >
                <Lock size={14} />
                Admin Login
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
