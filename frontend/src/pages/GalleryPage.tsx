import React, { useState, useEffect, useMemo } from 'react';
import { MediaHero } from '../components/media/MediaHero';
import { MediaFilterBar, MediaCategory } from '../components/media/MediaFilterBar';
import { FeaturedHighlights, FeaturedItem } from '../components/media/FeaturedHighlights';
import { PhotoGallery, PhotoMediaItem } from '../components/media/PhotoGallery';
import { VideoGallery, VideoMediaItem } from '../components/media/VideoGallery';
import { ChampionshipMoments, ChampionshipMoment } from '../components/media/ChampionshipMoments';
import { EventArchive, ArchiveEvent } from '../components/media/EventArchive';
import { MediaStatistics } from '../components/media/MediaStatistics';
import { SocialWall } from '../components/media/SocialWall';
import { MediaCTA } from '../components/media/MediaCTA';
import { MediaLightbox } from '../components/media/MediaLightbox';
import { VideoModal } from '../components/media/VideoModal';
import { ACADEMY_INFO } from '../constants/academy';
import { useAdminCMS } from '../contexts/AdminCMSContext';
import { useSiteMedia } from '../contexts/SiteMediaContext';

export const GalleryPage: React.FC = () => {
  const { media: cmsMedia } = useAdminCMS();
  const { collections, publishedMedia } = useSiteMedia();
  const [activeCategory, setActiveCategory] = useState<MediaCategory>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Video Modal State
  const [selectedVideo, setSelectedVideo] = useState<VideoMediaItem | null>(null);

  useEffect(() => {
    document.title = `Media Center & Archives | ${ACADEMY_INFO.shortName} International`;
  }, []);

  // Comprehensive Photo Database
  const allPhotos: PhotoMediaItem[] = [
    {
      id: 'p1',
      title: 'Explosive Gyaku-Tsuki Counter Strike',
      category: 'CHAMPIONSHIPS',
      event: '30th All-India FSKAI National Championship',
      date: 'Dec 16, 2024',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      aspect: 'wide',
      location: 'Mumbai Arena',
    },
    {
      id: 'p2',
      title: 'Unsu Kata Bunkai Jump Technique',
      category: 'SEMINARS',
      event: 'Asian Masterclass Seminar with Sensei Gavaskar',
      date: 'Aug 12, 2024',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      aspect: 'tall',
      location: 'Bandra Central Dojo',
    },
    {
      id: 'p3',
      title: 'Senior Male Kumite Final Seconds Blitz',
      category: 'CHAMPIONSHIPS',
      event: 'WKF Asian Karate Championship',
      date: 'Oct 24, 2024',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      aspect: 'square',
      location: 'Bangkok Arena',
    },
    {
      id: 'p4',
      title: 'Synchronized Team Kata Gojushiho-Sho',
      category: 'EVENTS',
      event: 'South Asian Karate Championship',
      date: 'Nov 18, 2023',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      aspect: 'wide',
      location: 'New Delhi Stadium',
    },
    {
      id: 'p5',
      title: 'High-Altitude Conditioning & Stance Drills',
      category: 'TRAINING',
      event: 'High-Performance Summer Camp',
      date: 'Jun 04, 2024',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      aspect: 'tall',
      location: 'Lonavala Sports Complex',
    },
    {
      id: 'p6',
      title: 'Black Belt Dan Belt Conferring Ceremony',
      category: 'GRADUATION',
      event: 'Annual Black Belt Graduation Assembly',
      date: 'Jan 10, 2024',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      aspect: 'square',
      location: 'FSKAI Headquarters',
    },
    {
      id: 'p7',
      title: 'Junior High-Performance Kumite Tactics',
      category: 'WORKSHOPS',
      event: 'National Youth Development Workshop',
      date: 'May 20, 2024',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      aspect: 'wide',
      location: 'Pune Regional Dojo',
    },
    {
      id: 'p8',
      title: 'International Referee & Judging Practical Test',
      category: 'WORKSHOPS',
      event: 'WKF Class-A Referee Course',
      date: 'Sep 05, 2024',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      aspect: 'square',
      location: 'Ahmedabad Convention Hall',
    },
  ];

  // Comprehensive Video Database
  const allVideos: VideoMediaItem[] = [
    {
      id: 'v1',
      title: 'Senior Kumite Final Match - 30th National Games',
      event: '30th All-India FSKAI National Championship',
      duration: '06:45',
      category: 'CHAMPIONSHIPS',
      thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '18,400',
      date: 'Dec 17, 2024',
      description: 'High-octane -75kg Kumite gold medal match featuring electronic scoring and decisive counter-punching.',
    },
    {
      id: 'v2',
      title: 'Masterclass: Kata Unsu Bunkai Breakdown',
      event: 'Asian Masterclass Seminar',
      duration: '14:20',
      category: 'SEMINARS',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '24,100',
      date: 'Aug 14, 2024',
      description: 'Sensei Sunil Gavaskar analyzes kinetic power transmission, stance alignment, and combat bunkai applications.',
    },
    {
      id: 'v3',
      title: 'Synchronized Team Kata Gold Performance',
      event: 'South Asian Karate Games',
      duration: '08:12',
      category: 'EVENTS',
      thumbnail: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '32,800',
      date: 'Nov 19, 2023',
      description: 'Watch the unanimous 5-0 victory performance of FSKAI Senior Male Kata Trio executing Gojushiho-Sho.',
    },
    {
      id: 'v4',
      title: 'Plyometric Speed & Footwork Drills',
      event: 'High-Performance Conditioning Camp',
      duration: '05:30',
      category: 'TRAINING',
      thumbnail: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '12,900',
      date: 'Jun 05, 2024',
      description: 'Intense 7-day summer conditioning camp drills for reaction time metrics and rapid stance transitions.',
    },
    {
      id: 'v5',
      title: 'International Black Belt Diploma Ceremony',
      event: 'Annual Black Belt Assembly',
      duration: '11:15',
      category: 'GRADUATION',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '9,500',
      date: 'Jan 11, 2024',
      description: 'Highlights from the formal black belt conferral and traditional bow-in ceremony.',
    },
    {
      id: 'v6',
      title: 'Biomechanical Safety & Strike Precision Workshop',
      event: 'WKF Referees & Coaches Workshop',
      duration: '09:40',
      category: 'WORKSHOPS',
      thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      views: '15,200',
      date: 'Sep 06, 2024',
      description: 'Practical scoring criteria and safety rules review with international referee panelists.',
    },
  ];

  const combinedPhotos = useMemo<PhotoMediaItem[]>(() => {
    const aspects: PhotoMediaItem['aspect'][] = ['wide', 'tall', 'square'];
    const mapCategoryToGalleryFilter = (cat: string): string => {
      const upper = (cat || '').toUpperCase();
      if (upper.includes('CHAMPION')) return 'CHAMPIONSHIPS';
      if (upper.includes('SEMINAR')) return 'SEMINARS';
      if (upper.includes('EVENT')) return 'EVENTS';
      if (upper.includes('GRAD') || upper.includes('BELT') || upper.includes('ACHIEVE')) return 'GRADUATION';
      if (upper.includes('WORKSHOP')) return 'WORKSHOPS';
      return 'TRAINING';
    };

    const gallerySlotAssets = [
      ...(collections.training_gallery || []),
      ...(collections.championships_gallery || []),
      ...(collections.events_gallery || []),
      ...(collections.student_achievements_gallery || []),
      ...publishedMedia.filter((m) =>
        ['Training Gallery', 'Championships', 'Events & Seminars', 'Student Achievements', 'Training Programs'].includes(m.category)
      ),
    ];

    const seenIds = new Set<string>();
    const managedPhotoItems: PhotoMediaItem[] = [];
    for (const m of gallerySlotAssets) {
      if (!m || !m.url || seenIds.has(m.mediaId)) continue;
      seenIds.add(m.mediaId);
      managedPhotoItems.push({
        id: m.mediaId,
        title: m.title,
        category: mapCategoryToGalleryFilter(m.category),
        event: m.caption || m.category || 'FSKAI Official Gallery',
        date: m.updatedAt ? String(m.updatedAt).split('T')[0] : '2026',
        image: m.optimizedUrl || m.url,
        aspect: aspects[managedPhotoItems.length % aspects.length],
        location: 'FSKAI Dojo',
      });
    }

    const cmsPhotoItems: PhotoMediaItem[] = cmsMedia
      .filter((m) => m.status !== 'draft' && m.status !== 'archived' && m.type !== 'video' && m.url)
      .map((m, idx) => ({
        id: m.id,
        title: m.title,
        category: mapCategoryToGalleryFilter(m.category || 'EVENTS'),
        event: m.category || 'FSKAI Official Gallery',
        date: m.uploadedAt || '2026',
        image: m.url,
        aspect: aspects[idx % aspects.length],
        location: 'FSKAI Dojo',
      }));

    const merged = [...managedPhotoItems];
    const existingTitles = new Set(merged.map((p) => p.title.trim().toLowerCase()));
    for (const item of [...cmsPhotoItems, ...allPhotos]) {
      const key = item.title.trim().toLowerCase();
      if (!existingTitles.has(key)) {
        existingTitles.add(key);
        merged.push(item);
      }
    }
    return merged;
  }, [collections, publishedMedia, cmsMedia]);

  // Filtering Logic
  const filteredPhotos = useMemo(() => {
    return combinedPhotos.filter((item) => {
      const categoryMatch =
        activeCategory === 'ALL' ||
        activeCategory === 'PHOTOS' ||
        item.category.toUpperCase() === activeCategory;

      const searchMatch =
        searchTerm === '' ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [combinedPhotos, activeCategory, searchTerm]);

  const filteredVideos = useMemo(() => {
    return allVideos.filter((item) => {
      const categoryMatch =
        activeCategory === 'ALL' ||
        activeCategory === 'VIDEOS' ||
        item.category.toUpperCase() === activeCategory;

      const searchMatch =
        searchTerm === '' ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const totalFilteredCount = filteredPhotos.length + filteredVideos.length;

  const handleOpenLightbox = (item: PhotoMediaItem, index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleSelectFeatured = (item: FeaturedItem) => {
    // Scroll smoothly to photo gallery and set filter if applicable
    const photoSection = document.getElementById('photo-gallery');
    if (photoSection) {
      photoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectMoment = (moment: ChampionshipMoment) => {
    // Open lightbox with first matching photo
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  const handleSelectArchive = (archive: ArchiveEvent) => {
    const photoSection = document.getElementById('photo-gallery');
    if (photoSection) {
      photoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SECTION 1: HERO SECTION */}
      <MediaHero />

      {/* SECTION 2: SMART FILTER BAR */}
      <MediaFilterBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        resultCount={totalFilteredCount}
      />

      {/* SECTION 3: FEATURED HIGHLIGHTS */}
      <FeaturedHighlights onSelectFeatured={handleSelectFeatured} />

      {/* SECTION 4: PHOTO GALLERY (NETFLIX MASONRY GRID) */}
      <PhotoGallery photos={filteredPhotos} onOpenLightbox={handleOpenLightbox} />

      {/* SECTION 5: VIDEO GALLERY */}
      <VideoGallery videos={filteredVideos} onSelectVideo={setSelectedVideo} />

      {/* SECTION 6: CHAMPIONSHIP MOMENTS */}
      <ChampionshipMoments onSelectMoment={handleSelectMoment} />

      {/* SECTION 7: EVENT ARCHIVE */}
      <EventArchive onSelectArchive={handleSelectArchive} />

      {/* SECTION 8: MEDIA STATISTICS */}
      <MediaStatistics />

      {/* SECTION 9: INSTAGRAM STYLE SOCIAL WALL */}
      <SocialWall />

      {/* SECTION 10: CALL TO ACTION BANNER */}
      <MediaCTA />

      {/* CINEMATIC LIGHTBOX */}
      <MediaLightbox
        isOpen={lightboxOpen}
        photoList={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />

      {/* VIDEO PLAYER MODAL */}
      <VideoModal
        isOpen={!!selectedVideo}
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </main>
  );
};
