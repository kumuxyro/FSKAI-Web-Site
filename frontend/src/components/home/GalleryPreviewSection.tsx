import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ArrowRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

const DEFAULT_GALLERY_PREVIEW = [
  {
    id: 'g1',
    title: 'International WKF Kata Precision',
    category: 'KATA',
    url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'g2',
    title: 'Elite Point Kumite Sparring',
    category: 'KUMITE',
    url: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'g3',
    title: 'High-Speed Conditioning & Agility',
    category: 'ATHLETICS',
    url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'g4',
    title: 'Sensei Sunil Gavaskar Master Clinic',
    category: 'SEMINAR',
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  },
];

export const GalleryPreviewSection: React.FC = () => {
  const { media } = useAdminCMS();
  const { getSlotCollection } = useSiteMedia();
  const managedGallery = getSlotCollection('training_gallery');

  const managedItems = managedGallery.map((m) => ({
    id: m.mediaId,
    title: m.title,
    alt: m.altText || m.title,
    category: (m.category || 'GALLERY').toUpperCase(),
    url: m.optimizedUrl || m.url,
  }));

  const cmsPhotos = media
    .filter((m) => m.status !== 'draft' && m.status !== 'archived' && m.type !== 'video' && m.url)
    .map((m) => ({
      id: m.id,
      title: m.title,
      alt: m.title,
      category: (m.category || 'GALLERY').toUpperCase(),
      url: m.url,
    }));

  const galleryItems =
    managedItems.length > 0
      ? managedItems.slice(0, 4)
      : [...cmsPhotos, ...DEFAULT_GALLERY_PREVIEW.map((d) => ({ ...d, alt: d.title }))].slice(0, 4);

  return (
    <Section variant="secondary" id="gallery-preview" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Cinematic Media"
          title="MEDIA GALLERY"
          subtitle="Capturing intense focus, explosive kicks, WKF championship titles, and master seminars in action."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                variant="surface"
                padding="none"
                redAccentBorder
                hoverEffect
                className="group relative overflow-hidden h-[360px] flex flex-col justify-end border border-[#2A2A2A]"
              >
                {/* Image Background with Hover Zoom */}
                <img
                  src={item.url}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-110 group-hover:brightness-90 transition-all duration-700"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                  <div className="mb-2">
                    <Badge variant="red">{item.category}</Badge>
                  </div>

                  <h3 className="text-xl font-display-sports font-black text-white uppercase leading-snug group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button
              variant="dark"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}
            >
              View Complete Media Gallery
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};
