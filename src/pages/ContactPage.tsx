import React from 'react';
import PageHeader from '../components/PageHeader';
import { COMPANY_DETAILS } from '../constants/content';
import { Mail, Phone, MapPin } from '../components/icons';

const ContactPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title="Contact Us" subtitle="We'd love to hear from you. Reach out with any questions or to discuss your next project." />

      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info */}
            <div className="bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Address</h3>
                    <p className="text-gray-600">{COMPANY_DETAILS.address}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-gray-600 hover:text-primary transition-colors">{COMPANY_DETAILS.email}</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Phone / WhatsApp</h3>
                    <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-gray-600 hover:text-primary transition-colors">{COMPANY_DETAILS.phone}</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;