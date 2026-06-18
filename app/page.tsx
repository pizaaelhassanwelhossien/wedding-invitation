'use client';

import { useState } from 'react';
import { weddingConfig } from '../wedding-config';
import OpeningExperience from '../components/OpeningExperience';
import HeroSection from '../components/HeroSection';
import CountdownSection from '../components/CountdownSection';
import StorySection from '../components/StorySection';
import EventDetails from '../components/EventDetails';
import LocationSection from '../components/LocationSection';
import GallerySection from '../components/GallerySection';
import RSVPSection from '../components/RSVPSection';
import MusicPlayer from '../components/MusicPlayer';
import GuestGreeting from '../components/GuestGreeting';
import Footer from '../components/Footer';

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <main
      className="min-h-screen relative overflow-x-clip"
      style={{
        backgroundColor: weddingConfig.colors.background,
        color: weddingConfig.colors.foreground,
        fontFamily: 'Georgia, "Times New Roman", Times, serif',
      }}
    >
      {/* Opening Experience */}
      {!isOpen && <OpeningExperience onOpen={handleOpen} />}

      {/* Guest Greeting */}
      {isOpen && <GuestGreeting />}

      {/* Music Player */}
      {isOpen && <MusicPlayer />}

      {/* Main Content */}
      {isOpen && (
        <div className="relative z-10">
          {/* Hero Section */}
          <HeroSection />

          {/* Countdown Section */}
          <CountdownSection />

          {/* Story Section */}
          <StorySection />

          {/* Event Details */}
          <EventDetails />

          {/* Location Section */}
          <LocationSection />

          {/* Gallery Section */}
          <GallerySection />

          {/* RSVP Section */}
          <RSVPSection />

          {/* Footer */}
          <Footer />
        </div>
      )}
    </main>
  );
}
