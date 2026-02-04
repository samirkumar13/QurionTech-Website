import React from 'react';
import PageHeader from '../components/PageHeader';
import { portfolioContent } from '../constants/content';

const PortfolioPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title={portfolioContent.title} subtitle={portfolioContent.subtitle} />

      <div className="py-20 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioContent.projects.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                  <ul className="mt-4 space-y-2 text-gray-600 text-sm list-disc list-inside">
                    {project.description.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <h4 className="font-semibold text-sm text-gray-800 mb-2">Tools Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span key={tool} className="bg-secondary text-primary text-xs font-medium px-2.5 py-1 rounded-full">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
