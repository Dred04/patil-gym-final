import React from 'react';
import { GYM_DETAILS, VERIFIED_REVIEWS } from '../data/gymData';
import { ScrollReveal } from '../hooks/useScrollReveal';
import { Star, ShieldCheck, ExternalLink } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Aggregate Proof */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 sm:mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
                Verified Feedback
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                Community Ratings
              </h2>
              <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
                4.7-star rating earned through disciplined training batches, 
                welcoming coaching, and well-maintained equipment in Dharwad.
              </p>
            </div>

            {/* Aggregate Rating Stat Card */}
            <div className="aesthetic-card p-6 sm:p-7 rounded-3xl flex items-center gap-6 shrink-0">
              <div className="text-center pr-6 border-r border-white/[0.08]">
                <div className="font-display text-4xl sm:text-5xl font-black text-amber-400 font-mono">
                  {GYM_DETAILS.rating}
                </div>
                <div className="flex items-center justify-center gap-1 mt-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-bold text-white">
                  {GYM_DETAILS.reviewCount}+ Verified Ratings
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  Google & Local Directory Reviews
                </div>
                <a
                  href={GYM_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                >
                  <span>View On Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Clean Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VERIFIED_REVIEWS.map((review, idx) => (
            <ScrollReveal key={review.id} delay={idx * 100}>
              <div className="aesthetic-card p-7 sm:p-8 rounded-3xl flex flex-col justify-between space-y-5 h-full">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                      {review.source} Verified
                    </span>
                  </div>

                  <div className="text-base font-bold text-white font-sans">
                    "{review.highlight}"
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {review.comment}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-semibold text-neutral-200">
                    {review.author}
                  </span>
                  <span className="font-mono text-neutral-500">{review.date}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
