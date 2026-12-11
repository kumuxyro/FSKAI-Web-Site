import React, { useState, useMemo } from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { EventsHero } from '../components/events/EventsHero';
import { EventsStickyFilter } from '../components/events/EventsStickyFilter';
import { UpcomingEvents } from '../components/events/UpcomingEvents';
import { TournamentCalendar } from '../components/events/TournamentCalendar';
import { FeaturedSeminar } from '../components/events/FeaturedSeminar';
import { PastEventsArchive } from '../components/events/PastEventsArchive';
import { EventCategories } from '../components/events/EventCategories';
import { EventHighlights } from '../components/events/EventHighlights';
import { EventFAQ } from '../components/events/EventFAQ';
import { EventCTA } from '../components/events/EventCTA';
import { EventRegistrationModal } from '../components/events/EventRegistrationModal';
import {
  UPCOMING_EVENTS,
  UpcomingEvent,
  CalendarEvent,
  EventHighlightItem,
} from '../constants/events';
import { useAdminCMS } from '../contexts/AdminCMSContext';

export const EventsPage: React.FC = () => {
  const { events: cmsEvents } = useAdminCMS();

  // State for Sticky Filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedLocation, setSelectedLocation] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('DATE_ASC');
  const [isLoadingSkeleton, setIsLoadingSkeleton] = useState<boolean>(false);

  // State for Modal Registration
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedModalEvent, setSelectedModalEvent] = useState<{
    title: string;
    category: string;
    date: string;
    fee: string;
  }>({
    title: '31st FSKAI All-India National Championship 2026',
    category: 'Competitions • National Level',
    date: 'Nov 14 - 16, 2026',
    fee: '₹1,500 per entry',
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedYear('ALL');
    setSelectedCategory('ALL');
    setSelectedLocation('ALL');
    setSortBy('DATE_ASC');
  };

  // Combine CMS events with default showcase events (deduplicating by title)
  const combinedEvents = useMemo<UpcomingEvent[]>(() => {
    const mapCategory = (cat?: string): UpcomingEvent['category'] => {
      const lower = (cat || '').toLowerCase();
      if (lower.includes('seminar') || lower.includes('master')) return 'Seminars';
      if (lower.includes('camp')) return 'Training Camps';
      if (lower.includes('belt') || lower.includes('grad')) return 'Black Belt Gradings';
      if (lower.includes('workshop') || lower.includes('clinic') || lower.includes('instructor')) {
        return 'Instructor Programs';
      }
      if (lower.includes('community')) return 'Community Events';
      return 'Competitions';
    };

    const mappedCms: UpcomingEvent[] = cmsEvents
      .filter((e) => e.status !== 'draft' && e.status !== 'archived')
      .map((e) => {
        const parsedDate = new Date(e.date);
        const isValid = !isNaN(parsedDate.getTime());
        const year = isValid ? parsedDate.getFullYear() : 2026;
        const month = isValid
          ? parsedDate.toLocaleDateString('en-US', { month: 'long' })
          : 'Upcoming';
        const formattedDate = isValid
          ? parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          : e.date;
        const city = e.location?.includes(',') ? e.location.split(',').slice(-1)[0].trim() : e.location || 'India';
        const spotsLeft = Math.max(5, (e.capacity || 200) - (e.registeredCount || 0));

        return {
          id: e.id,
          title: e.title,
          category: mapCategory(e.category),
          level: 'National',
          date: formattedDate,
          year,
          month,
          location: e.location || 'FSKAI Central Honbu Dojo',
          city,
          registrationStatus: spotsLeft < 20 ? 'FILLING FAST' : 'OPEN',
          spotsLeft,
          countdownTarget: isValid ? parsedDate.toISOString() : '2026-12-01T09:00:00Z',
          image:
            e.image ||
            'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
          description: e.description || '',
          isFeatured: Boolean(e.featured),
          chiefInstructor: 'Sensei Sunil Gavaskar – 5th Dan Black Belt',
          fee: e.fee || 'Standard Entry Fee',
        };
      });

    const cmsTitles = new Set(mappedCms.map((e) => e.title.trim().toLowerCase()));
    const fallbackDefaults = UPCOMING_EVENTS.filter(
      (evt) => !cmsTitles.has(evt.title.trim().toLowerCase())
    );
    return [...mappedCms, ...fallbackDefaults];
  }, [cmsEvents]);

  // Filtered & Sorted Events Calculation
  const filteredEvents = useMemo(() => {
    return combinedEvents.filter((evt) => {
      // Search Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = evt.title.toLowerCase().includes(query);
        const matchesCategory = evt.category.toLowerCase().includes(query);
        const matchesLocation = evt.location.toLowerCase().includes(query);
        const matchesCity = evt.city.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCategory && !matchesLocation && !matchesCity) {
          return false;
        }
      }

      // Year Filter
      if (selectedYear !== 'ALL' && evt.year !== Number(selectedYear)) {
        return false;
      }

      // Category Filter
      if (selectedCategory !== 'ALL' && evt.category !== selectedCategory) {
        return false;
      }

      // Location Filter
      if (
        selectedLocation !== 'ALL' &&
        !evt.city.toLowerCase().includes(selectedLocation.toLowerCase()) &&
        !evt.location.toLowerCase().includes(selectedLocation.toLowerCase())
      ) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'DATE_ASC') {
        return new Date(a.countdownTarget).getTime() - new Date(b.countdownTarget).getTime();
      }
      if (sortBy === 'DATE_DESC') {
        return new Date(b.countdownTarget).getTime() - new Date(a.countdownTarget).getTime();
      }
      if (sortBy === 'POPULAR') {
        return a.spotsLeft - b.spotsLeft; // Fewer spots left = higher demand
      }
      return 0;
    });
  }, [combinedEvents, searchQuery, selectedYear, selectedCategory, selectedLocation, sortBy]);

  // Handlers for trigger registration modal from various sub-components
  const handleOpenRegistration = (evt: UpcomingEvent) => {
    setSelectedModalEvent({
      title: evt.title,
      category: `${evt.category} • ${evt.level}`,
      date: evt.date,
      fee: evt.fee,
    });
    setIsModalOpen(true);
  };

  const handleOpenSeminarRegistration = () => {
    setSelectedModalEvent({
      title: 'Annual International Shotokan Masterclass 2026',
      category: 'Master Technical Seminar',
      date: 'October 2 - 4, 2026',
      fee: '₹3,000 (Includes SKIF Diploma & Patch)',
    });
    setIsModalOpen(true);
  };

  const handleOpenCalendarEventModal = (cal: CalendarEvent) => {
    setSelectedModalEvent({
      title: cal.title,
      category: `${cal.type} • ${cal.badge}`,
      date: `${cal.month} ${cal.day}, ${cal.year}`,
      fee: 'Standard Entry Fee',
    });
    setIsModalOpen(true);
  };

  const handleCategoryCardSelect = (catName: string) => {
    setSelectedCategory(catName);
    const element = document.getElementById('upcoming-events-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageLayout
      meta={{
        title: 'Events, Tournaments & Seminars | Sunil Gavaskar FSKAI',
        description:
          'Official 2026 FSKAI tournament calendar, national championships, Asian Shotokan masterclasses, high-altitude training camps, and black belt Dan examinations.',
      }}
    >
      {/* Hero Section */}
      <EventsHero
        onViewEventsClick={() => {
          const el = document.getElementById('sticky-event-filter');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onRegisterInterestClick={handleOpenSeminarRegistration}
      />

      {/* Sticky Filter Bar */}
      <EventsStickyFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        sortBy={sortBy}
        setSortBy={setSortBy}
        isLoadingSkeleton={isLoadingSkeleton}
        setIsLoadingSkeleton={setIsLoadingSkeleton}
        onResetFilters={handleResetFilters}
      />

      {/* Upcoming Events Grid */}
      <UpcomingEvents
        events={filteredEvents}
        isLoadingSkeleton={isLoadingSkeleton}
        onSelectEvent={handleOpenRegistration}
      />

      {/* Tournament Calendar Section */}
      <TournamentCalendar onSelectCalendarEvent={handleOpenCalendarEventModal} />

      {/* Featured Seminar Section */}
      <FeaturedSeminar onReserveSeatClick={handleOpenSeminarRegistration} />

      {/* Past Events Archive Section */}
      <PastEventsArchive />

      {/* Event Categories Section */}
      <EventCategories onCategorySelect={handleCategoryCardSelect} />

      {/* Event Highlights Section (Netflix-style Slider) */}
      <EventHighlights
        onSelectHighlight={(hl) => {
          setSelectedModalEvent({
            title: hl.title,
            category: `${hl.category} (${hl.year})`,
            date: hl.year,
            fee: 'Archive Highlight',
          });
          setIsModalOpen(true);
        }}
      />

      {/* Event FAQ Accordion */}
      <EventFAQ />

      {/* Final CTA */}
      <EventCTA
        onViewEventsClick={() => {
          const el = document.getElementById('upcoming-events-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Interactive Registration Modal */}
      <EventRegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eventTitle={selectedModalEvent.title}
        eventCategory={selectedModalEvent.category}
        eventDate={selectedModalEvent.date}
        eventFee={selectedModalEvent.fee}
      />
    </PageLayout>
  );
};

export default EventsPage;
