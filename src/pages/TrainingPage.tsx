import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { trainingContent } from '../constants/content';
import { CheckCircle, ChevronRight } from '../components/icons';

const AccordionItem: React.FC<{
  program: typeof trainingContent.programs[0];
  isOpen: boolean;
  onClick: () => void;
}> = ({ program, isOpen, onClick }) => (
  <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden">
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center p-6 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
    >
      <h3 className="text-xl font-semibold text-primary">{program.title}</h3>
      <ChevronRight
        className={`w-6 h-6 text-primary transform transition-transform ${isOpen ? 'rotate-90' : ''}`}
      />
    </button>
    {isOpen && (
      <div className="p-6 bg-white">
        <p className="text-gray-600 mb-4">{program.overview}</p>
        
        <h4 className="font-semibold text-gray-800 mb-2">Skills Covered:</h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {program.skills.map(skill => (
            <span key={skill} className="bg-secondary text-primary text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
          ))}
        </div>

        <h4 className="font-semibold text-gray-800 mb-2">Weekly Modules:</h4>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          {program.modules.map(module => <li key={module}>{module}</li>)}
        </ul>

        <h4 className="font-semibold text-gray-800 mb-2">Final Project:</h4>
        <p className="text-gray-600">{program.project}</p>
      </div>
    )}
  </div>
);

const TrainingPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleAccordionClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="animate-fadeIn">
      <PageHeader title={trainingContent.title} subtitle={trainingContent.description} />
      
      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-8">Our Programs</h2>
              {trainingContent.programs.map((program, index) => (
                <AccordionItem
                  key={program.title}
                  program={program}
                  isOpen={openIndex === index}
                  onClick={() => handleAccordionClick(index)}
                />
              ))}
            </div>
            
            <div className="bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-6">Program Deliverables</h2>
              <ul className="space-y-4">
                {trainingContent.deliverables.map(item => (
                  <li key={item} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 bg-gray-100 p-6 rounded-lg text-center">
            <p className="text-sm text-gray-600">
              <strong>Disclaimer:</strong> {trainingContent.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingPage;
