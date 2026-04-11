import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Instagram, MessageSquare, Sparkles, Phone, BookOpen } from 'lucide-react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import PageTransition from './PageTransition';
import { Page } from '../App';

interface HomeProps {
  setPage: (page: Page) => void;
  navigateToPortfolio: (category?: string) => void;
  key?: string;
}

interface RecentPhoto {
  id: string;
  url: string;
  category: string;
  description?: string;
  type?: 'photo' | 'instagram';
}

export default function Home({ setPage, navigateToPortfolio }: HomeProps) {
  const [recentPhotos, setRecentPhotos] = useState<RecentPhoto[]>([]);
  const [heroImage, setHeroImage] = useState<string>('/hero-new.jpg');

  useEffect(() => {
    const q = query(collection(db, 'photos'), orderBy('createdAt', 'desc'), limit(15));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as RecentPhoto[];
      
      // Find the latest Hero Background if it exists
      const hero = fetched.find(photo => photo.category === 'Hero Background' && photo.type !== 'instagram');
      if (hero) {
        setHeroImage(hero.url);
      }
      
      // Filter out Hero Background and instagram embeds from recent photos display
      setRecentPhotos(fetched.filter(photo => photo.category !== 'Hero Background' && photo.type !== 'instagram').slice(0, 5));
    });
    return () => unsubscribe();
  }, []);

  // Fallback images if nothing in database yet
  const displayPhotos = recentPhotos.length > 0 ? recentPhotos : [
    { id: '1', description: 'Bridal Glow', category: 'Bridal', url: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=800&q=80' },
    { id: '2', description: 'Elegant Saree Look', category: 'Traditional', url: 'https://images.unsplash.com/photo-1583391733958-d153111b4e00?auto=format&fit=crop&w=800&q=80' },
    { id: '3', description: 'Engagement Look', category: 'Engagement', url: 'https://images.unsplash.com/photo-1610036681023-149091937107?auto=format&fit=crop&w=800&q=80' }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-[#FAFAFA] min-h-screen pb-24">
        
        {/* Hero Section */}
        <section className="relative w-full min-h-[65vh] md:min-h-[75vh] rounded-b-[40px] overflow-hidden shadow-lg pb-8">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 bg-[#FAFAFA]">
            <img 
              src={heroImage} 
              alt="Supriya Reddy Makeover" 
              className="w-full h-full object-cover object-top opacity-90"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>

          {/* Top Left Name & Instagram */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="absolute top-6 left-6 md:top-8 md:left-12 z-20 flex items-center gap-2 text-white/90"
          >
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              <Instagram size={20} />
            </a>
            <span className="text-sm md:text-base font-medium tracking-wide">
              Supriya Reddy Vakidi
            </span>
          </motion.div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-12 max-w-7xl mx-auto pt-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-sm md:text-base tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-4"
            >
              Artistry & Elegance
            </motion.h2>

            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-2xl md:text-4xl font-bold text-white leading-tight max-w-md mb-6"
            >
              Premium Makeover Services in <span className="text-[#D4AF37]">Nizamabad</span>
            </motion.h3>

            {/* Bio Info moved into Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col gap-5 max-w-xl bg-black/30 backdrop-blur-sm p-5 md:p-6 rounded-3xl border border-white/10"
            >
              <div className="space-y-3 text-white">
                <p className="font-bold text-base md:text-lg flex items-center gap-2">
                  👰‍♀️ All types of makeover 💄
                </p>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {['Bridal Makeover', 'Saree Draping', 'Saree Box Folding', 'Hairstyles'].map((service, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium text-gray-100">
                      <Sparkles size={12} className="text-[#D4AF37]" /> {service}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mt-2">
                <button 
                  onClick={() => setPage('services')}
                  className="inline-flex items-center justify-center gap-2 text-black bg-[#D4AF37] hover:bg-[#B8962E] transition-colors px-6 py-3 rounded-full font-bold text-sm shadow-md w-full sm:w-auto"
                >
                  <BookOpen size={18} />
                  Book Now
                </button>
                <div className="flex gap-2 w-full sm:w-auto">
                  <a href="tel:9542067440" className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors px-6 py-3 rounded-full font-bold text-sm shadow-md">
                    <Phone size={18} className="text-[#D4AF37]" />
                    9542067440
                  </a>
                  <a 
                    href="https://wa.me/919542067440?text=Hi%20Supriya!%20I%20would%20like%20to%20inquire%20about%20your%20makeover%20services." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center text-white bg-white/10 hover:bg-[#25D366]/20 border border-white/20 hover:border-[#25D366] transition-colors px-4 py-3 rounded-full shadow-md"
                    title="Chat on WhatsApp"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366]">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                </div>
                <div className="flex gap-3 w-full sm:w-auto justify-center sm:justify-start">
                  <a href="#" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors bg-white/5">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors bg-white/5">
                    <MessageSquare size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 mt-12">
          
          {/* Recent Makeovers & Events */}
          <section className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900">Recent Makeovers & Events</h3>
              <button 
                onClick={() => setPage('portfolio')}
                className="text-sm font-semibold text-[#D4AF37] hover:text-[#B8962E] transition-colors"
              >
                View All
              </button>
            </div>
            
            <div className="flex overflow-x-auto pb-4 hide-scrollbar gap-4 snap-x">
              {displayPhotos.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative min-w-[280px] md:min-w-[320px] h-48 rounded-2xl overflow-hidden snap-start cursor-pointer group shadow-sm"
                  onClick={() => navigateToPortfolio(item.category)}
                >
                  <img src={item.url} alt={item.description || item.category} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-3 left-3 bg-[#D4AF37] text-black text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-sm">
                    {item.category}
                  </div>
                  
                  <h4 className="absolute bottom-3 left-4 text-white font-semibold text-sm md:text-base line-clamp-1">
                    {item.description || `${item.category} Makeover`}
                  </h4>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="mb-16">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="text-[#D4AF37]" size={24} />
              Client Love
            </h3>
            
            <div className="flex overflow-x-auto pb-6 hide-scrollbar gap-6 snap-x">
              {[
                { name: 'Priya Sharma', role: 'Bride', text: 'Supriya made me look absolutely stunning on my wedding day. The makeup was flawless and lasted all night!', rating: 5 },
                { name: 'Anjali Reddy', role: 'Party Guest', text: 'Loved the soft glam look! She perfectly understood what I wanted and delivered beyond expectations.', rating: 5 },
                { name: 'Kavya Rao', role: 'Bride', text: 'The traditional South Indian bridal look was perfect. The saree draping was so neat and comfortable.', rating: 5 },
              ].map((testimonial, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="min-w-[300px] md:min-w-[350px] bg-white p-6 rounded-3xl shadow-sm border border-gray-100 snap-start"
                >
                  <div className="flex gap-1 mb-4 text-[#D4AF37]">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <svg key={j} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    ))}
                  </div>
                  <p className="text-gray-600 italic mb-6 text-sm md:text-base leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FAFAFA] border border-gray-200 flex items-center justify-center text-[#D4AF37] font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
