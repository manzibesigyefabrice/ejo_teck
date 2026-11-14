import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub, FaTwitter, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { CONTACT } from '../data/contact';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Our Team', path: '/team' },
  { label: 'Contact', path: '/contact' },
];

const serviceLinks = [
  { label: 'Web Development', path: '/services' },
  { label: 'Software Development', path: '/services' },
  { label: 'UI/UX & Design', path: '/services' },
  { label: 'Digital Marketing', path: '/services' },
  { label: 'Business Automation', path: '/services' },
  { label: 'Maintenance & Support', path: '/services' },
];

const productLinks = [
  { label: 'EJO BookingFlow', path: '/products' },
  { label: 'EJO MenuFlow', path: '/products' },
  { label: 'EJO ShopTrack', path: '/products' },
  { label: 'EJO BizDesk', path: '/products' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080E1F] border-t border-white/8">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-extrabold tracking-tight text-white">EJO<span className="text-[#12C8E8]">TECH</span></span>
            </Link>
            <p className="text-[#A8B2C5] text-sm leading-relaxed mb-5">
              Building innovative digital solutions that help businesses work smarter, connect better, and grow faster.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {[
                { Icon: FaFacebookF, href: CONTACT.social.facebook, label: 'Facebook' },
                { Icon: FaInstagram, href: CONTACT.social.instagram, label: 'Instagram' },
                { Icon: FaLinkedinIn, href: CONTACT.social.linkedin, label: 'LinkedIn' },
                { Icon: FaGithub, href: CONTACT.social.github, label: 'GitHub' },
                { Icon: FaTwitter, href: CONTACT.social.twitter, label: 'Twitter' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center text-[#A8B2C5] hover:bg-[#087BFF] hover:text-white transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 text-sm text-[#A8B2C5] hover:text-white hover:gap-2.5 transition-all duration-200 group"
                  >
                    <FaArrowRight size={11} className="text-[#087BFF] group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Products */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5 mb-6">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 text-sm text-[#A8B2C5] hover:text-white transition-colors duration-200 group"
                  >
                    <FaArrowRight size={11} className="text-[#12C8E8] group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 text-sm text-[#A8B2C5] hover:text-white transition-colors duration-200 group"
                  >
                    <FaArrowRight size={11} className="text-[#12C8E8] group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt size={16} className="text-[#087BFF] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#A8B2C5]">{CONTACT.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope size={16} className="text-[#087BFF] flex-shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="text-sm text-[#A8B2C5] hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt size={16} className="text-[#087BFF] flex-shrink-0" />
                <a href={`tel:${CONTACT.phone}`} className="text-sm text-[#A8B2C5] hover:text-white transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#A8B2C5]">
            &copy; {currentYear} EJO TECK. All rights reserved.
          </p>
          <p className="text-xs font-semibold bg-gradient-to-r from-[#087BFF] to-[#12C8E8] bg-clip-text text-transparent">
            EJO TECK &mdash; Innovate. Develop. Grow.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-[#A8B2C5] hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-[#A8B2C5] hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


