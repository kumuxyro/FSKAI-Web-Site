import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Badge } from '../common/Badge';
import { ZoomIn, Calendar, MapPin, Image as ImageIcon } from 'lucide-react';
import { GalleryImage } from '../common/image/GalleryImage';

export interface PhotoMediaItem {
  id: string;
  title: string;
  category: string;
  event: string;
  date: string;
  image: string;
  aspect: 'square' | 'wide' | 'tall';
  location: string;
}

interface PhotoGalleryProps {
  photos: PhotoMediaItem[];
  onOpenLightbox: (item: PhotoMediaItem, index: number) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, onOpenLightbox }) => {
  return (
    <Section variant="primary" id="photo-gallery" className="py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <SectionTitle
            eyebrow="High-Resolution Photography"
            title="PHOTO GALLERY"
            subtitle="Action photography capturing the intensity, precision, and spirit of Shotokan Karate."
            className="mb-0 text-left"
          />

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111] border border-[#2A2A2A] text-xs font-mono text-[#E50914] font-extrabold uppercase shrink-0">
            <ImageIcon className="w-4 h-4" />
            <span>Showing {photos.length} High-Res Photos</span>
          </div>
        </div>

        {photos.length === 0 ? (
          <div className="p-12 text-center bg-[#111111] border border-[#2A2A2A] rounded-2xl text-[#B3B3B3] text-sm">
            No photos found matching your search or category filter. Try selecting &quot;ALL&quot; or clearing your search term.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((item, index) => {
              const aspect =
                item.aspect === 'tall'
                  ? 'portrait'
                  : item.aspect === 'wide'
                  ? 'video'
                  : 'square';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
                >
                  <GalleryImage
                    src={item.image}
                    alt={item.title}
                    title={item.title}
                    category={item.category}
                    date={item.date}
                    location={item.location}
                    aspectRatio={aspect}
                    placeholderLabel={`Gallery Photo Placeholder #${index + 1}`}
                    onClick={() => onOpenLightbox(item, index)}
                  />
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
};

