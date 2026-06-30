/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import DownloadSection from './components/DownloadSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased bg-white text-gray-950 overflow-x-hidden selection:bg-brand-pink-light selection:text-brand-pink-dark">
      {/* Sticky Glassmorphic Header Navigation */}
      <Header />

      {/* Main Container Layout */}
      <main className="relative h-full w-full">
        {/* Hero Section containing main title, slogan, mobile app store CTA buttons, and desktop-only QR Code */}
        <Hero />

        {/* Centered Phone and App Download Badges Section */}
        <DownloadSection />

        {/* Final Bottom Call to Action Section */}
        <CallToAction />
      </main>

      {/* Minimalist Footer */}
      <Footer />
    </div>
  );
}
