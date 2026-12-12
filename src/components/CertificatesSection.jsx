import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ExternalLink,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  Briefcase,
  BadgeCheck,
  LayoutGrid,
  Presentation,
} from 'lucide-react';
import { certificatesList } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';
import TiltCard3D from './TiltCard3D.jsx';
import AnimatedSlideDeck from './AnimatedSlideDeck.jsx';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'internships', label: 'Internships' },
  { id: 'certifications', label: 'Certifications' },
];

export default function CertificatesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('slides');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const internships = certificatesList.filter((c) => c.category === 'Internship');
  const certifications = certificatesList.filter((c) => c.category !== 'Internship');

  const visibleList =
    activeTab === 'internships'
      ? internships
      : activeTab === 'certifications'
        ? certifications
        : certificatesList;

  const selectedCert = selectedIndex !== null ? visibleList[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % visibleList.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + visibleList.length) % visibleList.length);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleList.length]);

  const renderCard = (cert, idxInVisible, isInternship, staggerIdx = idxInVisible) => (
    <motion.div
      key={cert.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, delay: staggerIdx * 0.12 }}
      className="min-w-0"
    >
      <TiltCard3D
        className="group glass-panel flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-navy-800/40 hover:shadow-glow-blue dark:hover:border-electric-400/45"
        maxTilt={4.5}
      >
        <button
          type="button"
          onClick={() => setSelectedIndex(idxInVisible)}
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100/90 p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-800 dark:border-white/10 dark:bg-slate-950/65 dark:focus-visible:ring-electric-400"
          aria-label={`View ${cert.name}`}
        >
          <img
            src={cert.image}
            alt={`${cert.name} issued by ${cert.organization}`}
            loading="lazy"
            className="h-full w-full rounded-lg bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/25 bg-slate-900/90 px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
            <Eye className="h-3.5 w-3.5 text-electric-400" />
            View Certificate
          </span>
        </button>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  isInternship
                    ? 'border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400'
                    : 'border-orchid-600/20 bg-purple-50 text-orchid-600 dark:border-orchid-400/35 dark:bg-orchid-500/15 dark:text-orchid-400'
                }`}
              >
                {cert.category}
              </span>
              <span className="text-slate-500 dark:text-slate-400">{cert.date}</span>
            </div>

            <h4 className="interactive-heading mt-3 text-base font-bold leading-snug text-slate-900 dark:text-white">
              {cert.name}
            </h4>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              {cert.organization}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
            <button
              type="button"
              onClick={() => setSelectedIndex(idxInVisible)}
              className="interactive-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 dark:from-electric-600/90 dark:to-orchid-500/90"
            >
              <Eye className="h-3.5 w-3.5" />
              View Certificate
            </button>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.name} online`}
                className="interactive-btn inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:border-navy-800 hover:bg-blue-50 hover:text-navy-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-electric-400/50 dark:hover:bg-white/10 dark:hover:text-white"
                title="Open issuer verification link"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </TiltCard3D>
    </motion.div>
  );

  return (
    <section
      id="certificates"
      className="relative overflow-hidden border-b border-slate-200/70 bg-transparent py-20 transition-colors duration-300 dark:border-white/10 sm:py-24"
    >
      <div className="section-container relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            icon={Award}
            eyebrow="Key Certifications"
            title="Internships & Credentials"
            subtitle="Verified internships and core certifications shown in their original format."
          />

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Tabs */}
            <div role="tablist" aria-label="Filter certificates" className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                const count =
                  tab.id === 'internships'
                    ? internships.length
                    : tab.id === 'certifications'
                      ? certifications.length
                      : certificatesList.length;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedIndex(null);
                    }}
                    className={`interactive-btn relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      isSelected
                        ? 'text-white'
                        : 'border border-slate-200 bg-white/90 text-slate-700 hover:border-navy-800/30 hover:text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="certTabPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 shadow-glow-blue dark:border dark:border-electric-400/40 dark:from-electric-600/40 dark:to-orchid-500/35"
                      />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slides / View All Switch */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-white/90 p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setViewMode('slides')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'slides'
                    ? 'bg-navy-900 text-white dark:bg-electric-600 dark:text-white'
                    : 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Presentation className="h-3.5 w-3.5" />
                Slides
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'grid'
                    ? 'bg-navy-900 text-white dark:bg-electric-600 dark:text-white'
                    : 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                View All
              </button>
            </div>
          </div>
        </div>

        {/* One-After-One Animated Certificate Slides (Default) */}
        {viewMode === 'slides' ? (
          <div className="mt-10">
            <AnimatedSlideDeck
              items={visibleList}
              resetKey={activeTab}
              pausedExternal={selectedIndex !== null}
              deckLabel="Verified Certificates Showcase"
              getLabel={(c) => c.name}
              renderSlide={(cert, idxInVisible) => {
                const isInternship = cert.category === 'Internship';
                return (
                  <TiltCard3D
                    className="glass-panel rounded-t-none border-t-0 p-5 sm:p-7"
                    maxTilt={2.5}
                  >
                    <div className="grid items-center gap-7 lg:grid-cols-12">
                      <div className="lg:col-span-6">
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(idxInVisible)}
                          aria-label={`View full size ${cert.name}`}
                          className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100/90 p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 dark:border-white/10 dark:bg-slate-950/65 dark:focus-visible:ring-electric-400"
                        >
                          <img
                            src={cert.image}
                            alt={`${cert.name} issued by ${cert.organization}`}
                            className="h-full w-full rounded-lg bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/25 bg-slate-900/90 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                            <Eye className="h-3.5 w-3.5 text-electric-400" />
                            Inspect Original
                          </span>
                        </button>
                      </div>

                      <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                                isInternship
                                  ? 'border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400'
                                  : 'border-orchid-600/20 bg-purple-50 text-orchid-600 dark:border-orchid-400/35 dark:bg-orchid-500/15 dark:text-orchid-400'
                              }`}
                            >
                              {isInternship ? (
                                <Briefcase className="h-3.5 w-3.5" />
                              ) : (
                                <BadgeCheck className="h-3.5 w-3.5" />
                              )}
                              {cert.category}
                            </span>
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              {cert.date}
                            </span>
                          </div>

                          <h3 className="interactive-heading mt-4 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                            {cert.name}
                          </h3>
                          <p className="mt-1.5 text-sm font-semibold text-navy-800 dark:text-electric-400">
                            {cert.organization}
                          </p>

                          {cert.credentialId && (
                            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Verified Credential ID
                              </p>
                              <p className="mt-0.5 font-mono text-xs font-bold text-slate-800 dark:text-slate-200 sm:text-sm">
                                {cert.credentialId}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                          <button
                            type="button"
                            onClick={() => setSelectedIndex(idxInVisible)}
                            className="interactive-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 dark:from-electric-600 dark:to-orchid-500"
                          >
                            <Eye className="h-4 w-4" />
                            View Full Certificate
                          </button>

                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="interactive-btn inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-navy-800 hover:bg-blue-50/70 dark:border-white/20 dark:bg-white/[0.05] dark:text-white dark:hover:border-electric-400/50 dark:hover:bg-white/10"
                            >
                              <ExternalLink className="h-4 w-4" />
                              Verify Online
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                );
              }}
            />
          </div>
        ) : (
          /* Structured Grouped Grid View (Staggered One-by-One Entrance) */
          <>
            {(activeTab === 'all' || activeTab === 'internships') && (
              <div className="mt-10">
                <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-navy-800/20 bg-blue-50 text-navy-800 dark:border-electric-400/30 dark:bg-electric-500/15 dark:text-electric-400">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Internships ({internships.length})
                    </h3>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {internships.map((cert, i) => renderCard(cert, i, true, i))}
                </div>
              </div>
            )}

            {(activeTab === 'all' || activeTab === 'certifications') && (
              <div className={activeTab === 'all' ? 'mt-12' : 'mt-10'}>
                <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-orchid-600/20 bg-purple-50 text-orchid-600 dark:border-orchid-400/30 dark:bg-orchid-500/15 dark:text-orchid-400">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Technical Certifications ({certifications.length})
                    </h3>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {certifications.map((cert, i) => {
                    const idxInVisible = activeTab === 'all' ? internships.length + i : i;
                    return renderCard(cert, idxInVisible, false, i);
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Full-Size Certificate Lightbox */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate: ${selectedCert.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md dark:bg-midnight-950/90"
          onClick={() => setSelectedIndex(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-midnight-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-white/10">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {selectedCert.name}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  {selectedCert.organization} • {selectedCert.date}
                  {selectedCert.credentialId ? ` • ID: ${selectedCert.credentialId}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close certificate viewer"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100 p-4 text-center dark:bg-midnight-950">
              <img
                src={selectedCert.image}
                alt={`${selectedCert.name} full certificate`}
                className="mx-auto max-h-[68vh] w-auto rounded-lg bg-white shadow-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3 dark:border-white/10 dark:bg-midnight-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + visibleList.length) % visibleList.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % visibleList.length)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                  {selectedIndex + 1} of {visibleList.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800/30 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-blue-100 dark:border-electric-400/35 dark:bg-electric-500/15 dark:text-electric-400 dark:hover:bg-electric-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Online
                  </a>
                )}
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-navy-900 to-electric-600 px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110 dark:from-electric-600 dark:to-orchid-500"
                >
                  Open Original Image
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
