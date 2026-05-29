export const BRAND = {
  name: 'SAFLIX',
  fullName: 'SAFLIX Cleaning Solutions',
  tagline: 'Clean Better. Smell Fresher.',
  phone: '+91 9718916385',
  phoneRaw: '919718916385',
  email: 'Supportsaflix@gmail.com',
  location: 'Delhi, India',
  whatsappPrefillMessage:
    'Hi SAFLIX!\n\nI visited your website and have a question:\n\n',
  get whatsappUrl() {
    return `https://wa.me/${this.phoneRaw}?text=${encodeURIComponent(this.whatsappPrefillMessage)}`;
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Business', href: '#business' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const SIZES = ['100ML', '500ML', '1L', '5L'];
