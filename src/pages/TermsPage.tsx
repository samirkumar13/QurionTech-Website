import React from 'react';
import PageHeader from '../components/PageHeader';

const TermsPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title="Terms & Conditions" subtitle="Please read these terms and conditions carefully before using our website or services." />

      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 prose lg:prose-xl max-w-4xl">
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing our website or using our services, you agree to be bound by these Terms and Conditions. If you disagree with any part of the terms, you may not access the service.
          </p>
          
          <h2>2. Services</h2>
          <p>
            QURION TECHNOLOGY (OPC) PRIVATE LIMITED provides various technology solutions and educational services ("Services"). The specific terms for any Service will be outlined in a separate agreement or contract.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of QURION TECHNOLOGY (OPC) PRIVATE LIMITED and its licensors.
          </p>
          
          <h2>4. Use of Website</h2>
          <p>
            You agree not to use the website in any way that is unlawful, or harms the company or any other person or entity.
          </p>
          
          <h2>5. Project-Based Learning Programs</h2>
          <p>
            Our training programs are educational services designed for skill development. We do not guarantee employment or academic credit. The acceptance of program deliverables for academic purposes is at the sole discretion of the participant's educational institution.
          </p>
          
          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall QURION TECHNOLOGY (OPC) PRIVATE LIMITED, nor its directors, employees, or partners, be liable for any indirect, incidental, special, consequential or punitive damages resulting from your access to or use of, or inability to access or use, the Service.
          </p>
          
          <h2>7. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
