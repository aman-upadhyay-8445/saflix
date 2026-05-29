import { motion } from 'framer-motion';
import { whyChooseItems } from '../data/whyChooseUs';
import SectionHeading from './ui/SectionHeading';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-aqua-500/10 blur-3xl"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Why Choose Us"
          title="The SAFLIX Advantage"
          subtitle="Everything you expect from an imported premium brand — delivered locally with care."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group rounded-3xl glass p-8 transition-all duration-300 hover:border-cyan-400/30 hover:premium-shadow"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="mb-5 inline-flex rounded-2xl bg-gradient-to-br from-cyan-400/20 to-aqua-500/10 p-4"
                >
                  <Icon className="h-8 w-8 text-cyan-400" />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
