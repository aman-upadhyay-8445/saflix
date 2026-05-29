import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const highlights = [
  {
    title: 'Powerful Cleaning',
    description:
      'Advanced surfactants lift dirt, grease, and stains from floors and dishes with ease.',
  },
  {
    title: 'Strong Foam',
    description:
      'Rich, dense foam spreads evenly and clings to surfaces for superior cleaning action.',
  },
  {
    title: 'Long-Lasting Fragrance',
    description:
      'Premium rose, lemon, chandan, and lime scents that keep your space fresh for hours.',
  },
  {
    title: 'Affordable Pricing',
    description:
      'Imported-brand quality at local Delhi prices — great value in every bottle.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute top-1/2 right-0 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-400/5 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="About Us"
          title="Delhi's Premium Local Cleaning Brand"
          subtitle="SAFLIX Cleaning Solutions brings world-class cleaning performance to homes and businesses across Delhi — without the imported price tag."
        />

        <motion.div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div className="overflow-hidden rounded-3xl premium-shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=700&q=80&auto=format&fit=crop"
                alt="SAFLIX cleaning products manufacturing"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-4 glass-strong rounded-2xl p-5 sm:right-4"
            >
              <p className="font-display text-3xl font-bold gradient-text">100%</p>
              <p className="text-sm text-slate-400">Made for Indian Homes</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-relaxed text-slate-300">
              Founded in <strong className="text-white">Delhi, India</strong>, SAFLIX
              is a trusted local brand delivering premium floor cleaners and
              dishwasher liquids for households, PGs, restaurants, and hotels.
              We combine powerful formulas with captivating fragrances — so every
              clean feels fresh and luxurious.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              From compact 100ML packs to economical 5L bulk containers, our
              product range is designed to meet every need — whether you are
              mopping your home or stocking a commercial kitchen.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 rounded-2xl glass p-4 transition-colors hover:border-cyan-400/20"
                >
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-400" />
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
