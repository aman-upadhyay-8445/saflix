import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { supplyItems } from '../data/businessSupply';
import { BRAND } from '../data/constants';
import SectionHeading from './ui/SectionHeading';

export default function BusinessSupply() {
  return (
    <section
      id="business"
      className="section-padding relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800/50 to-navy-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.08)_0%,_transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Business Supply"
          title="Bulk Solutions for Your Business"
          subtitle="Partner with SAFLIX for reliable supply to PGs, restaurants, hotels, and distributors across Delhi NCR."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {supplyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-3xl glass-strong p-7 transition-all hover:border-cyan-400/25 ${
                  i === supplyItems.length - 1 && supplyItems.length % 3 !== 0
                    ? 'md:col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                <Icon className="mb-4 h-10 w-10 text-aqua-400" />
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 via-transparent to-aqua-500/10 p-8 sm:flex-row sm:p-10"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Ready for a bulk quote?
            </h3>
            <p className="mt-2 text-slate-400">
              Contact us for custom pricing on PG, restaurant, and hotel orders.
            </p>
          </div>
          <motion.a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-aqua-500 px-8 py-4 font-semibold text-navy-900"
          >
            Get Bulk Quote
            <ArrowRight className="h-5 w-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
