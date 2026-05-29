import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import SectionHeading from './ui/SectionHeading';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Testimonials"
          title="Trusted by Homes & Businesses"
          subtitle="Real feedback from customers across Delhi who choose SAFLIX every day."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl glass p-8 transition-all hover:border-cyan-400/20 hover:premium-shadow"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-cyan-400/15" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-base leading-relaxed text-slate-300">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
                <motion.div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-aqua-500 font-display text-sm font-bold text-navy-900">
                  {t.avatar}
                </motion.div>
                <div>
                  <cite className="not-italic font-semibold text-white">
                    {t.name}
                  </cite>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
