
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, socialLinks, footerLinks } from '../constants/content';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from './icons';

const SocialIcon = ({ platform }: { platform: 'Facebook' | 'Twitter' | 'LinkedIn' }) => {
  switch (platform) {
    case 'Facebook': return <Facebook />;
    case 'Twitter': return <Twitter />;
    case 'LinkedIn': return <Linkedin />;
    default: return null;
  }
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDUwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDQ1MCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTgwIDBIMjBDOC45NSAwIDAgOC45NSAwIDIwVjgwQzAgOTEuMDUgOC45NSAxMDAgMjAgMTAwSDUwVjg0SDIwQzE3LjggODQgMTYgODIuMiAxNiA4MFYyMEMxNiAxNy44IDE3LjggMTYgMjAgMTZIODBDODIuMiAxNiA4NCAxNy44IDg0IDIwVjUwSDEwMFYyMEMxMDAgOC45NSA5MS4wNSAwIDgwIDBaIiBmaWxsPSIjODY0RkZCIi8+PHBhdGggZD0iTTUwIDUwQzUwIDY5Ljg4IDY1LjEyIDg2IDg0IDg2QzkyLjg0IDg2IDEwMCA3OC44NCAxMDAgNzBWNTBINTBaIiBmaWxsPSIjODY0RkZCIi8+PHRleHQgeD0iMTIwIiB5PSI1MCIgZm9udC1mYW1pbHk9IlBvcHBpbnMsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMzAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSI+UXVyaW9uIFRlY2hub2xvZ3k8L3RleHQ+PHRleHQgeD0iMTIwIiB5PSI3NSIgZm9udC1mYW1pbHk9IlBvcHBpbnMsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IndoaXRlIj4iVFJBTlNGT1JNSU5HIElERUFTIElOVE8gUkVBTElUWS4iPC90ZXh0Pjwvc3ZnPg==" alt="Qurion Technology" className="w-56" />
            <p className="text-gray-400 text-sm">
              
              {COMPANY_DETAILS.name}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(link => (
                <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">{link.platform}</span>
                  <SocialIcon platform={link.platform as 'Facebook' | 'Twitter' | 'LinkedIn'} />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.quickLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white text-sm transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Legal</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white text-sm transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Contact Us</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start text-sm">
                <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{COMPANY_DETAILS.address}</span>
              </li>
              <li className="flex items-center text-sm">
                <Mail className="w-5 h-5 mr-3 flex-shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-gray-400 hover:text-white transition-colors">{COMPANY_DETAILS.email}</a>
              </li>
              <li className="flex items-center text-sm">
                <Phone className="w-5 h-5 mr-3 flex-shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-gray-400 hover:text-white transition-colors">{COMPANY_DETAILS.phone}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_DETAILS.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;