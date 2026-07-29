import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Download, FileText, CheckCircle2, ShieldCheck, Sparkles, Eye, Award } from 'lucide-react';

export const BrochureDownload: React.FC = () => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
    }, 1200);
  };

  return (
    <Section variant="secondary" id="download-brochure" hasGrid className="py-20">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          eyebrow="Official Prospectus & Syllabus"
          title="DOWNLOAD BROCHURE"
          subtitle="Explore the complete 2026 FSKAI International Prospectus, including Dan grading rules, tournament pathways, and fee charts."
        />

        <div className="mt-12">
          <Card
            variant="surface"
            redAccentBorder
            hoverEffect
            className="p-8 sm:p-12 border border-[#2A2A2A] relative overflow-hidden bg-[#111111]"
          >
            {/* Background Red Flare */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Document Cover Preview Card */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/4] max-w-xs mx-auto rounded-2xl overflow-hidden border-2 border-[#E50914]/40 bg-[#050505] p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(229,9,20,0.3)] group hover:scale-105 transition-transform duration-500">
                  {/* Subtle Background Pattern */}
                  <img
                    src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800"
                    alt="FSKAI Official Prospectus Cover"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 filter contrast-125"
                  />

                  <div className="relative z-10 flex justify-between items-start">
                    <Badge variant="red">2026 EDITION</Badge>
                    <Award className="w-6 h-6 text-[#E50914]" />
                  </div>

                  <div className="relative z-10 space-y-2 my-auto text-center">
                    <span className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest block">
                      OFFICIAL PUBLICATION
                    </span>
                    <h4 className="text-2xl font-display-sports font-black text-white uppercase tracking-tight">
                      FSKAI PROSPECTUS & SYLLABUS
                    </h4>
                    <p className="text-[10px] font-mono text-[#B3B3B3]">
                      Funakoshi Shotokan Karate Association International
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-[#2A2A2A] flex justify-between items-center text-[9px] font-mono text-[#B3B3B3]">
                    <span>PDF • 18 PAGES • 4.2 MB</span>
                    <FileText className="w-3.5 h-3.5 text-[#E50914]" />
                  </div>
                </div>
              </div>

              {/* Prospectus Highlights & Action */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <Badge variant="red" className="mb-3">
                    COMPREHENSIVE GUIDE
                  </Badge>
                  <h3 className="text-3xl font-display-sports font-black text-white uppercase leading-tight mb-3">
                    WHAT IS INSIDE THE 2026 PROSPECTUS?
                  </h3>
                  <p className="text-xs text-[#B3B3B3] leading-relaxed">
                    Download our official digital handbook designed for prospective students, parents, and affiliating martial arts clubs.
                  </p>
                </div>

                {/* Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  {[
                    'Complete Kyu & Dan Belt Syllabus',
                    'WKF Tournament Weight Classes',
                    'Sensei Sunil Gavaskar Bio & Lineage',
                    'Quarterly Fee & Uniform Guide',
                    'Dojo Kun Code of Conduct',
                    'Club Affiliation Guidelines',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#181818] border border-[#2A2A2A]">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0" />
                      <span className="text-white font-bold">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Download Button */}
                <div className="pt-4 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center gap-4">
                  <Button
                    variant="primary"
                    size="xl"
                    iconLeft={
                      downloaded ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Download className={`w-5 h-5 ${downloading ? 'animate-bounce' : ''}`} />
                      )
                    }
                    onClick={handleDownload}
                    className="w-full sm:w-auto shadow-[0_0_30px_rgba(229,9,20,0.5)]"
                  >
                    {downloading
                      ? 'Preparing PDF Download...'
                      : downloaded
                      ? 'Prospectus Downloaded!'
                      : 'Download Prospectus (PDF)'}
                  </Button>

                  {downloaded && (
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      File saved to downloads folder
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
};
