import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/constants';
import SectionHeading from './ui/SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi SAFLIX,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMy question:\n${form.message}`,
    );
    window.open(`https://wa.me/${BRAND.phoneRaw}?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phoneRaw}` },
    { icon: Mail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: MapPin, label: 'Location', value: BRAND.location, href: null },
  ];

  return (
    <section id="contact" className="section-padding relative bg-navy-900/40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Contact"
          title="Get in Touch"
          subtitle="Order products, request bulk quotes, or ask us anything — we're here to help."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              const content = (
                <div className="flex items-start gap-4 rounded-2xl glass p-5 transition-colors hover:border-cyan-400/20">
                  <div className="rounded-xl bg-cyan-400/10 p-3">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {info.label}
                    </p>
                    <p className="mt-1 font-medium text-white">{info.value}</p>
                  </div>
                </div>
              );
              return info.href ? (
                <a key={info.label} href={info.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={info.label}>{content}</div>
              );
            })}

            <motion.a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-semibold text-white shadow-lg shadow-green-500/20 transition-all hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </motion.a>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl glass premium-shadow"
            >
              <div className="flex h-56 items-center justify-center bg-navy-800/80 sm:h-64">
                <div className="text-center">
                  <MapPin className="mx-auto h-10 w-10 text-cyan-400/60" />
                  <p className="mt-3 font-medium text-slate-400">Google Map</p>
                  <p className="text-sm text-slate-500">{BRAND.location}</p>
                  <a
                    href="https://maps.google.com/?q=Delhi,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-cyan-400 hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl glass-strong p-8 premium-shadow"
          >
            <h3 className="font-display text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Fill the form and we&apos;ll open WhatsApp with your details.
            </p>

            <motion.div className="mt-6 space-y-4">
              {[
                { name: 'name', label: 'Your Name', type: 'text', required: true },
                { name: 'email', label: 'Email Address', type: 'email', required: true },
                { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
              ].map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="mb-1.5 block text-sm font-medium text-slate-300"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                    placeholder={field.label}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="Type your question here — products, pricing, bulk orders, delivery..."
                />
              </div>
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-aqua-500 py-4 font-semibold text-navy-900"
            >
              <Send className="h-4 w-4" />
              {submitted ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
