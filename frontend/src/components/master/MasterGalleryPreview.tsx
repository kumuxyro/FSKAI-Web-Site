import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ArrowRight, Eye, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const MasterGalleryPreview: React.FC = () => {
  const { getSlotCollection } = useSiteMedia();
  const managedMasterPhotos = getSlotCollection('master_gallery');
  const spans = ['md:col-span-8', 'md:col-span-4', 'md:col-span-4', 'md:col-span-8'];
  const defaultImages = [
    {
      id: 'mg1',
      title: 'Sensei Demonstrating Advanced Shotokan Kata',
      category: 'KATA DEMO',
      url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      span: 'md:col-span-8',
    },
    {
      id: 'mg2',
      title: 'International WKF Referee Clinic',
      category: 'SEMINAR',
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      span: 'md:col-span-4',
    },
    {
      id: 'mg3',
      title: 'National Championship Trophy Presentation',
      category: 'AWARDS',
      url: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      span: 'md:col-span-4',
    },
    {
      id: 'mg4',
      title: 'Black Belt Dan Grading Board',
      category: 'GRADING',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      span: 'md:col-span-8',
    },
  ];

  const images =
    managedMasterPhotos.length > 0
      ? managedMasterPhotos.slice(0, 6).map((item, idx) => ({
          id: item.mediaId,
          title: item.title,
          category: (item.category || 'MASTER GALLERY').toUpperCase(),
          url: item.optimizedUrl || item.url,
          alt: item.altText || item.title,
          span: spans[idx % spans.length],
        }))
      : defaultImages.map((item) => ({ ...item, alt: item.title }));

  return (
    <Section variant="primary" id="master-gallery">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Visual Documentary"
          title="MASTER GALLERY PREVIEW"
          subtitle="Moments captured on the tatami — master seminars, black belt testings, and international championship finals."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          {images.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={item.span}
            >
              <Card
                variant="surface"
                padding="none"
                redAccentBorder
                hoverEffect
                className="group relative overflow-hidden h-[340px] flex flex-col justify-end border border-[#2A2A2A]"
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-110 group-hover:brightness-95 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                  <div className="mb-2">
                    <Badge variant="red">{item.category}</Badge>
                  </div>
                  <h3 className="text-xl font-display-sports font-black text-white uppercase leading-tight group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/gallery">
            <Button
              variant="dark"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}
            >
              View Full Gallery
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};
