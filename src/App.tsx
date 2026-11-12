/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { EquipmentSection } from './components/EquipmentSection';
import { ScheduleSection } from './components/ScheduleSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { EnquirySection } from './components/EnquirySection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { EnquiryModal } from './components/EnquiryModal';
import { GymChatbot } from './components/GymChatbot';
import { PrivacyNoticePage } from './components/PrivacyNoticePage';
import { DataRightsPage } from './components/DataRightsPage';
import { TermsPage } from './components/TermsPage';
import { TrackingConsentBanner } from './components/TrackingConsentBanner';
import { SPA_ROUTE_EVENT } from './utils/dpdpPreferences';

export default function App() {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', syncPath);
    window.addEventListener(SPA_ROUTE_EVENT, syncPath);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener(SPA_ROUTE_EVENT, syncPath);
    };
  }, []);

  const handleOpenEnquiry = () => {
    setIsEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryModalOpen(false);
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  const renderMainContent = () => {
    if (currentPath === '/privacy') {
      return <PrivacyNoticePage />;
    }
    if (currentPath === '/data-rights') {
      return <DataRightsPage />;
    }
    if (currentPath === '/terms') {
      return <TermsPage />;
    }
    return (
      <>
        <Hero 
          onOpenEnquiry={handleOpenEnquiry} 
          onOpenChat={handleOpenChat}
        />
        <AboutSection />
        <EquipmentSection onOpenEnquiry={handleOpenEnquiry} />
        <ScheduleSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <EnquirySection />
        <FinalCtaSection onOpenEnquiry={handleOpenEnquiry} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-amber-500 selection:text-neutral-950 font-sans">
      {/* Subtle Horizontal Scroll Progress Bar at the Very Top of the Screen */}
      <ScrollProgressBar />

      {/* Interactive Cursor Spotlight Glow Effect */}
      <CursorSpotlight />

      {/* Primary Top Bar */}
      <Header 
        onOpenEnquiry={handleOpenEnquiry} 
        onOpenChat={handleOpenChat}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderMainContent()}
      </main>

      {/* Quiet Footer */}
      <Footer />

      {/* Mobile Sticky Quick Action Bar */}
      <MobileBottomBar 
        onOpenEnquiry={handleOpenEnquiry} 
        onOpenChat={handleOpenChat}
      />

      {/* Quick Enquiry Modal */}
      <EnquiryModal 
        isOpen={isEnquiryModalOpen} 
        onClose={handleCloseEnquiry} 
      />

      {/* Multi-Turn Gemini AI Coach & Assistant */}
      <GymChatbot 
        isOpen={isChatOpen}
        onClose={handleCloseChat}
        onOpen={handleOpenChat}
      />

      {/* DPDP Non-Essential Third-Party Embed Consent Banner */}
      <TrackingConsentBanner />
    </div>
  );
}

