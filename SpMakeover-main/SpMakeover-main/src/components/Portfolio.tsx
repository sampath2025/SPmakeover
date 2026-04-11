import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import PageTransition from './PageTransition';
import InstagramEmbed from './InstagramEmbed';

import InstagramPost from './InstagramPost';

interface PortfolioProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

interface GalleryImage {
  id: string;
  url: string;
  category: string;
  description?: string;
  type?: 'photo' | 'instagram';
}

const DEFAULT_IMAGES: GalleryImage[] = [
  { id: 'default-1', url: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=800&q=80', category: 'Bridal' },
  { id: 'default-2', url: 'https://images.unsplash.com/photo-1583391733958-d153111b4e00?auto=format&fit=crop&w=800&q=80', category: 'Traditional' },
  { id: 'default-3', url: 'https://images.unsplash.com/photo-1610036681023-149091937107?auto=format&fit=crop&w=800&q=80', category: 'Engagement' },
  { id: 'default-4', url: 'https://images.unsplash.com/photo-1621012430307-b4774b78d3cb?auto=format&fit=crop&w=800&q=80', category: 'Haldi' },
  { id: 'default-5', url: 'https://images.unsplash.com/photo-1516975080661-41dc11a035fc?auto=format&fit=crop&w=800&q=80', category: 'Party' },
  { id: 'default-6', url: 'https://images.unsplash.com/photo-1599643478514-4a4e08d509c8?auto=format&fit=crop&w=800&q=80', category: 'Jewelry' },
];

const CATEGORIES = ['All', 'Bridal', 'Traditional', 'Engagement', 'Haldi', 'Party', 'Jewelry'];

export default function Portfolio({ activeCategory, setActiveCategory }: PortfolioProps) {
  const [images, setImages] = useState<GalleryImage[]>(DEFAULT_IMAGES);

  // Load uploaded images from Firestore on mount
  useEffect(() => {
    const q = query(collection(db, 'photos'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedImages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as GalleryImage[];
      
      // Combine default images with fetched images
      setImages([...fetchedImages, ...DEFAULT_IMAGES]);
    }, (error) => {
      console.error("Error fetching photos:", error);
    });

    return () => unsubscribe();
  }, []);

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-20">
        {/* Gallery Grid */}
        <div className="columns-2 gap-3 md:gap-6 space-y-3 md:space-y-6 mb-12">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid overflow-hidden group rounded-xl relative"
              >
                {img.type === 'instagram' ? (
                  <InstagramPost url={img.url} />
                ) : (
                  <>
                    <img 
                      src={img.url} 
                      alt={`${img.category} piece`} 
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <span className="text-white font-medium text-sm tracking-wider uppercase">{img.category}</span>
                      {img.description && (
                        <span className="text-white/80 text-xs mt-1 font-light line-clamp-2">{img.description}</span>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredImages.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              No photos found in this category. Be the first to upload one!
            </div>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-20">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-[#D4AF37] text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 mt-20"
        >
          <h2 className="text-sm tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4">Live Updates</h2>
          <h3 className="text-4xl serif italic font-light">From Instagram</h3>
        </motion.div>

        <InstagramEmbed />
      </div>
    </PageTransition>
  );
}
