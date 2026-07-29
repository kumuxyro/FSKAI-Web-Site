import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { MapPin, Navigation, Compass, Phone, Clock, ExternalLink } from 'lucide-react';
import { ACADEMY_INFO } from '../../constants/academy';

export const AcademyLocationMap: React.FC = () => {
  const openGoogleMaps = () => {
    const addressQuery = encodeURIComponent(`${ACADEMY_INFO.address}, ${ACADEMY_INFO.cityState}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${addressQuery}`, '_blank');
  };

  return (
    <Section variant="primary" id="academy-location-map" className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Visit Headquarters"
          title="ACADEMY LOCATION"
          subtitle="Located at the heart of Mumbai with easy access via Western Express Highway and Suburban Metro."
        />

        <div className="mt-12 bg-[#111111] border border-[#2A2A2A] rounded-2xl overflow-hidden shadow-2xl relative">
          {/* Top Red Bar */}
          <div className="h-1.5 bg-[#E50914] w-full" />

          {/* Map Container Stage */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#050505] group">
            {/* Dark Styled Map Imagery */}
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000"
              alt="FSKAI International High Performance Center Location Map"
              className="w-full h-full object-cover filter contrast-125 brightness-40 group-hover:scale-105 transition-transform duration-1000"
            />

            {/* Dark Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#050505]/60 to-[#050505]/80" />

            {/* Interactive Pin Marker Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="relative"
              >
                <div className="w-14 h-14 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-[0_0_40px_rgba(229,9,20,0.8)] border-2 border-white">
                  <MapPin className="w-7 h-7 fill-white text-[#E50914]" />
                </div>
                <div className="w-14 h-3 bg-[#E50914]/40 rounded-full blur-md mx-auto mt-1" />
              </motion.div>

              <div className="bg-[#111111]/90 backdrop-blur-md border border-[#E50914] px-4 py-2 rounded-xl text-center shadow-2xl">
                <span className="text-xs font-display-sports font-black text-white uppercase block">
                  FSKAI INTERNATIONAL HQ
                </span>
                <span className="text-[10px] font-mono text-[#E50914] font-extrabold block">
                  Sector 4, High Performance Center
                </span>
              </div>
            </div>

            {/* Bottom Floating Map Info Bar */}
            <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111111]/90 backdrop-blur-xl border border-[#2A2A2A] p-6 rounded-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="red">HEADQUARTERS</Badge>
                  <span className="text-xs font-mono text-[#B3B3B3]">Mumbai Campus</span>
                </div>
                <h4 className="text-lg font-display-sports font-black text-white uppercase">
                  {ACADEMY_INFO.address}, {ACADEMY_INFO.cityState}
                </h4>
                <p className="text-xs text-[#B3B3B3] font-mono">
                  Metro Station: Sector 4 Station (5 min walk) • Valet Parking Available
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                iconRight={<Navigation className="w-4 h-4" />}
                onClick={openGoogleMaps}
                className="shrink-0 shadow-[0_0_20px_rgba(229,9,20,0.5)]"
              >
                Open Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
