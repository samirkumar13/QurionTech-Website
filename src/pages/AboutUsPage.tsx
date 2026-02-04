import React from 'react';
import PageHeader from '../components/PageHeader';
import { aboutContent, COMPANY_DETAILS } from '../constants/content';

const AboutUsPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title={aboutContent.title} subtitle={aboutContent.introduction} />
      
      <div className="py-20 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-gray-600">{aboutContent.vision}</p>
            </div>
            <div className="bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-gray-600">{aboutContent.mission}</p>
            </div>
          </div>
          
          {/* Core Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {aboutContent.values.map(value => (
                <div key={value.name}>
                  <h3 className="text-xl font-semibold text-gray-800">{value.name}</h3>
                  <p className="mt-2 text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Founder Bio */}
           <div className="bg-gray-50 rounded-lg p-10 text-center max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet the Founder</h2>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">{aboutContent.founder.bio}</p>
          </div>

           {/* CIN */}
           <div className="mt-20 text-center">
                <h3 className="text-lg font-semibold text-gray-800">Corporate Information</h3>
                <p className="mt-2 text-gray-600">
                    {COMPANY_DETAILS.name}<br/>
                </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
