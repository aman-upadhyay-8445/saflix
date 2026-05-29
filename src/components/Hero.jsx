import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND } from '../data/constants';

const floatingVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-24 pb-16 lg:pt-32"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(0,229,255,0.15), transparent)',
            'radial-gradient(ellipse 70% 50% at 60% -10%, rgba(38,198,218,0.2), transparent)',
            'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(0,229,255,0.15), transparent)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.02%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-cyan-300"
          >
            <Sparkles className="h-4 w-4" />
            Premium Cleaning Brand · Delhi, India
          </motion.div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-white">{BRAND.fullName.split(' ')[0]}</span>
            <br />
            <span className="gradient-text">Cleaning Solutions</span>
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-aqua-400 sm:text-2xl">
            {BRAND.tagline}
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
            Experience powerful cleaning, rich foam, and long-lasting fragrances
            — crafted locally in Delhi with imported-brand quality at affordable
            prices.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-aqua-500 to-cyan-400 bg-[length:200%_auto] px-8 py-4 font-semibold text-navy-900 premium-shadow-lg transition-all hover:bg-right"
            >
              Order Now
              <ArrowRight className="h-5 w-5" />
            </motion.a>
            <motion.button
              type="button"
              onClick={() => scrollTo('#contact')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-2xl glass px-8 py-4 font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/10"
            >
              Contact Us
            </motion.button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { value: '4+', label: 'Premium Products' },
              { value: '5L', label: 'Bulk Sizes' },
              { value: '24h', label: 'Fast Delivery' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-cyan-300">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-400/20 via-transparent to-aqua-500/20 blur-3xl" />
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="relative"
          >
            <div className="glass-strong overflow-hidden rounded-3xl premium-shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80&auto=format&fit=crop"
                alt="Premium cleaning products by SAFLIX"
                className="aspect-[4/5] w-full object-cover sm:aspect-square"
                loading="eager"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-4 left-4 right-4 glass rounded-2xl p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Best Seller
                </p>
                <p className="mt-1 font-display font-bold text-white">
                  Floor Cleaner Range
                </p>
                <p className="text-sm text-slate-400">Rose · Lemon · Chandan</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5 }}
            className="absolute -top-4 -right-2 hidden w-36 overflow-hidden rounded-2xl border border-white/20 shadow-xl sm:block lg:-right-8"
          >
            <img
              src="https://images.unsplash.com/photo-1563453392219-159e455b45f9?w=300&q=80&auto=format&fit=crop"
              alt="Lemon floor cleaner"
              className="aspect-square object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
            className="absolute -bottom-4 -left-2 hidden w-32 overflow-hidden rounded-2xl border border-white/20 shadow-xl sm:block lg:-left-8"
          >
            <img
              src="https://images.unsplash.com/photo-1610557892470-55d9d77791ee?w=300&q=80&auto=format&fit=crop"
              alt="Dishwasher liquid"
              className="aspect-square object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
