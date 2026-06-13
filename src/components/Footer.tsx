import React from 'react'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'
import settings from '../data/settings.json'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Facebook, href: settings.socialLinks.facebook, label: 'Facebook' },
    { icon: Instagram, href: settings.socialLinks.instagram, label: 'Instagram' },
    { icon: Twitter, href: settings.socialLinks.twitter, label: 'Twitter' },
    { icon: Linkedin, href: settings.socialLinks.linkedin, label: 'LinkedIn' },
  ]

  const footerLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Members', href: '/members' },
    { label: 'Events', href: '/events' },
    { label: 'Gallery', href: '/gallery' },
  ]

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Organization Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/images/logos/lions-logo.jpeg"
                alt="Lions Club logo"
                className="w-10 h-10 rounded-full object-cover"
              />
              <h3 className="font-bold text-lg">{settings.siteName}</h3>
            </div>
            <p className="text-neutral-400 text-sm">{settings.siteDescription}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-neutral-400 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start space-x-2 text-neutral-400">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-start space-x-2 text-neutral-400">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>{settings.contactPhone}</span>
              </li>
              <li className="flex items-start space-x-2 text-neutral-400">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>{settings.contactAddress}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4 text-white">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-gold-400 transition-colors"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-700 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-neutral-400">
          <p>&copy; {currentYear} {settings.siteName}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
