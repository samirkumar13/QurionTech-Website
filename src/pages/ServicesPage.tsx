import React from 'react';
import { servicesContent } from '../constants/content';
import PageHeader from '../components/PageHeader';

const ServicesPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title={servicesContent.title} subtitle={servicesContent.subtitle} />

      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {servicesContent.services.map((service) => (
              <div key={service.name} className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary text-primary mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
                <p className="mt-2 text-base text-gray-600">{service.description}</p>
                <button className="mt-6 text-sm font-semibold text-primary hover:text-primary-dark group">
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
