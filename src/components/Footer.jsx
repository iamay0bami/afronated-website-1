import { motion } from 'framer-motion';
import { Youtube, Twitter, Instagram, Mail, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@afronated', // Replace with actual URL
      color: 'hover:text-red-500'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/afronated', // Replace with actual URL
      color: 'hover:text-blue-400'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/afronated', // Replace with actual URL
      color: 'hover:text-pink-500'
    }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Interviews', href: '#interviews' },
    { name: 'Submit Your Story', href: '#submit' },
    { name: 'Meet the Team', href: '#team' },
    { name: 'Partnerships', href: '#partner' }
  ];

  return (
    <footer className="bg-black text-white py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-grotesk font-bold tracking-tight">
                AFRO-NATED
              </h3>
              <div className="h-0.5 bg-accent-red mt-2 w-24" />
            </div>
            
            <p className="text-white/70 leading-relaxed max-w-md">
              A creative media collective building community through stories, culture, and collaboration. 
              Celebrating African creative voices, one story at a time.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all ${social.color}`}
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-grotesk font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-white/70 hover:text-accent-red transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-accent-red transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-grotesk font-semibold">
              Stay Connected
            </h4>
            
            <div className="space-y-4">
              <a
                href="mailto:hello@afronated.com"
                className="text-white/70 hover:text-accent-red transition-colors inline-flex items-center gap-2"
              >
                <Mail size={18} />
                <span>hello@afronated.com</span>
              </a>
              
              <div className="pt-4">
                <p className="text-white/70 text-sm mb-3">
                  Subscribe to our YouTube for the latest interviews and content
                </p>
                <motion.a
                  href="https://youtube.com/@afronated?sub_confirmation=1" // Replace with actual URL
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red hover:bg-accent-red/90 rounded-lg transition-all text-sm font-medium"
                >
                  <Youtube size={16} />
                  <span>Subscribe Now</span>
                  <ExternalLink size={14} />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} Afro-Nated. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-accent-red transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent-red transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-8 text-center">
          <p className="text-white/40 text-sm italic">
            Where African creativity lives ✨
          </p>
        </div>
      </div>
    </footer>
  );
}
