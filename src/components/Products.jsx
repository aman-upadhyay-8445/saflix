import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { SIZES, BRAND } from '../data/constants';
import SectionHeading from './ui/SectionHeading';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Products() {
  return (
    <section id="products" className="section-padding relative bg-navy-900/50">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Our Products"
          title="Premium Cleaning Range"
          subtitle="Four signature formulas — each crafted with powerful cleaning, rich foam, and a fragrance you'll love."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-8 sm:grid-cols-2"
        >
          {products.map((product) => (
            <motion.article
              key={product.id}
              variants={item}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${product.accent} glass premium-shadow transition-all duration-300 hover:border-cyan-400/30 hover:premium-shadow-lg ${product.borderAccent}`}
            >
              <div className="relative h-56 overflow-hidden sm:h-64">
                <motion.img
                  src={product.image}
                  alt={`${product.name} - ${product.fragrance}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <motion.div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-xs font-semibold text-cyan-300">
                  {product.category}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {product.name}
                </h3>
                <p className="mt-1 text-aqua-400 font-medium">{product.fragrance}</p>

                <ul className="mt-4 space-y-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Available Sizes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => (
                      <span
                        key={size}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors group-hover:border-cyan-400/30 group-hover:text-cyan-300"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400/90 to-aqua-500 py-3.5 text-sm font-semibold text-navy-900 transition-all hover:from-cyan-400 hover:to-aqua-400"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Order This Product
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
