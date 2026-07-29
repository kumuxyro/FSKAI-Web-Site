import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Heart, MessageCircle, Instagram, ExternalLink, Sparkles } from 'lucide-react';

export interface SocialPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
}

export const SocialWall: React.FC = () => {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const socialPosts: SocialPost[] = [
    {
      id: 'sp1',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      caption: 'Explosive Kata Unsu speed during the WKF Asian Open eliminations! #Shotokan #FSKAI #Kata',
      likes: 1240,
      comments: 88,
      date: '2 days ago',
    },
    {
      id: 'sp2',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      caption: 'Sensei Sunil Gavaskar demonstrating Gyaku-Tsuki kinetic drive at the Bandra Central Dojo. #KarateDo',
      likes: 2150,
      comments: 142,
      date: '4 days ago',
    },
    {
      id: 'sp3',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      caption: '30th All-India National Championship Gold medal podium finish for cadet squad! 🏆 #Champions',
      likes: 3410,
      comments: 210,
      date: '1 week ago',
    },
    {
      id: 'sp4',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      caption: 'International Dan Grading Diploma conferring ceremony for 45 new Black Belts. OSS! #BlackBelt',
      likes: 1890,
      comments: 95,
      date: '2 weeks ago',
    },
  ];

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Section variant="secondary" id="social-wall" hasGrid className="py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
          <SectionTitle
            eyebrow="Social Stream"
            title="INSTAGRAM SOCIAL WALL"
            subtitle="Follow @fskai_official for daily dojo updates, training clips, and live competition highlights."
            className="mb-0 text-left"
          />

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] text-white text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-lg shrink-0 group"
          >
            <Instagram className="w-4 h-4 text-[#E50914]" />
            <span>@FSKAI_OFFICIAL</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#B3B3B3] group-hover:text-white" />
          </a>
        </div>

        {/* Square Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialPosts.map((post, idx) => {
            const isLiked = likedPosts[post.id];
            const displayLikes = post.likes + (isLiked ? 1 : 0);

            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="overflow-hidden border border-[#2A2A2A] h-full flex flex-col justify-between group relative"
                >
                  {/* Square Image Box */}
                  <div className="relative aspect-square overflow-hidden bg-[#050505]">
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />

                    {/* Dark Hover Overlay */}
                    <div className="absolute inset-0 bg-[#050505]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-white">
                      <p className="text-xs font-sans leading-relaxed line-clamp-4">
                        {post.caption}
                      </p>

                      <div className="flex items-center justify-between text-xs font-mono pt-4 border-t border-[#2A2A2A]">
                        <button
                          onClick={(e) => toggleLike(post.id, e)}
                          className="flex items-center gap-1.5 hover:text-[#E50914] transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isLiked ? 'fill-[#E50914] text-[#E50914]' : 'text-white'
                            }`}
                          />
                          <span>{displayLikes}</span>
                        </button>

                        <div className="flex items-center gap-1.5 text-[#B3B3B3]">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </div>
                      </div>
                    </div>

                    {/* Top Right Insta Tag */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#2A2A2A] flex items-center justify-center text-white shadow-xl">
                      <Instagram className="w-4 h-4 text-[#E50914]" />
                    </div>
                  </div>

                  {/* Footer Text */}
                  <div className="p-4 bg-[#111111] border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#B3B3B3]">
                    <span className="text-[#E50914] font-extrabold uppercase">@fskai_official</span>
                    <span>{post.date}</span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
