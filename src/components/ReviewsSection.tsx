import { useState } from 'react';
import { BadgeCheck, MessageSquareQuote, Star } from 'lucide-react';
import { Language, PRACTICE, REVIEWS } from '../data/practice';
import { ScrollReveal } from './ScrollReveal';

interface ReviewsSectionProps {
  lang: Language;
}

type ReviewFilter = 'all' | 'humaine' | 'confiance' | 'gentillesse';

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const isArabic = lang === 'ar';
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filters: { id: ReviewFilter; label: { fr: string; ar: string } }[] = [
    { id: 'all', label: { fr: `Tous (${PRACTICE.reviewCount})`, ar: `الكل (${PRACTICE.reviewCount})` } },
    { id: 'humaine', label: { fr: 'Humaine (9)', ar: 'إنسانية (9)' } },
    { id: 'confiance', label: { fr: 'Confiance (7)', ar: 'ثقة (7)' } },
    { id: 'gentillesse', label: { fr: 'Gentillesse (6)', ar: 'لطف وحسن استقبال (6)' } },
  ];

  const visibleReviews =
    filter === 'all' ? REVIEWS : REVIEWS.filter((r) => r.tag === filter);

  return (
    <section id="testimonials" className="section-y bg-secondary/70 overflow-x-clip">
      <div className="container-site">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-warm-soft text-primary-deep text-xs font-bold uppercase tracking-wider">
              <MessageSquareQuote className="w-4 h-4 text-warm" />
              <span>{isArabic ? 'آراء المرضى' : 'Avis Patients'}</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight text-foreground">
              {isArabic
                ? 'ثقة مرضانا: 5.0 من 5 على جوجل'
                : 'La confiance de nos patients : 5,0 ★ sur Google'}
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white border border-border shadow-soft self-start lg:self-auto">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-5 h-5 fill-warm text-warm" />
              ))}
            </div>
            <div className="text-sm font-bold text-foreground">
              {PRACTICE.rating} / 5 · {PRACTICE.reviewCount}{' '}
              {isArabic ? 'تقييم موثق' : 'avis vérifiés'}
            </div>
          </div>
        </ScrollReveal>

        {/* Pill Filter Tags */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-gradient-primary text-white shadow-glow'
                    : 'bg-white border border-border text-foreground hover:bg-primary-soft hover:text-primary'
                }`}
              >
                {f.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review, idx) => (
            <ScrollReveal key={review.id} delayMs={idx * 70}>
              <article className="h-full rounded-[24px] bg-white border border-border/80 p-6 shadow-soft flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="w-4 h-4 fill-warm text-warm" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                      <BadgeCheck className="w-4 h-4" />
                      <span>{isArabic ? 'رأي موثق' : 'Avis vérifié'}</span>
                    </span>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                    « {review.quote[lang]} »
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-soft text-primary font-bold text-xs flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-sm text-foreground truncate">
                      {review.author}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {review.treatment[lang]} · {review.date[lang]}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
