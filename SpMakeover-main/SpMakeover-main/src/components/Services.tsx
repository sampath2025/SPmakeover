import { motion } from 'motion/react';
import PageTransition from './PageTransition';
import { Page } from '../App';

interface Service {
  title: string;
  price: string;
  description: string;
  image: string;
}

interface ServicesProps {
  setPage: (page: Page) => void;
}

export default function Services({ setPage }: ServicesProps) {
  const services: Service[] = [
    {
      title: "Bridal Makeover",
      price: "Contact for Pricing",
      description: "A comprehensive luxury makeup application designed to last through tears, sweat, and dancing. Tailored specifically for your big day to make you look flawless.",
      image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Saree Draping & Box Folding",
      price: "Contact for Pricing",
      description: "Professional saree draping services for any occasion. We also offer specialized saree box folding to keep your precious garments perfectly pleated and ready to wear.",
      image: "https://images.unsplash.com/photo-1583391733958-d153111b4e00?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Hairstyles",
      price: "Contact for Pricing",
      description: "Elegant and trendy hairstyles customized to complement your outfit and face shape. From traditional braids to modern updos.",
      image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-sm tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4">Offerings</h2>
          <h1 className="text-5xl md:text-6xl serif italic font-light">Services & Pricing</h1>
        </motion.div>

        <div className="grid gap-20">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/5] overflow-hidden group">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-12">
                <h3 className="text-3xl serif italic mb-2">{service.title}</h3>
                <p className="text-sm tracking-widest uppercase text-[var(--color-gold)] mb-6">{service.price}</p>
                <p className="text-black/70 leading-relaxed font-light">{service.description}</p>
                
                <div className="mt-10">
                  <button 
                    onClick={() => setPage('contact')}
                    className="text-xs tracking-[0.2em] uppercase border-b border-black pb-1 hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-colors"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
