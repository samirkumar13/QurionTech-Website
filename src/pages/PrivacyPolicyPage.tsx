import React from 'react';
import PageHeader from '../components/PageHeader';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title="Privacy Policy" subtitle="Your privacy is important to us." />

      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 prose lg:prose-xl max-w-4xl">
          <h2>1. Introduction</h2>
          <p>
            Welcome to QURION TECHNOLOGY (OPC) PRIVATE LIMITED. We are committed to protecting your privacy and handling your personal data in an open and transparent manner. This privacy policy explains how we collect, use, and share your personal information.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            We may collect personal information from you such as your name, email address, phone number, and any other information you provide when you:
            <ul>
              <li>Contact us through our website form.</li>
              <li>Inquire about our services or training programs.</li>
              <li>Engage with us for our educational services.</li>
            </ul>
          </p>

          <h2>3. How We Use Your Information</h2>
          <p>
            Your information is used to:
            <ul>
              <li>Respond to your inquiries and provide customer support.</li>
              <li>Provide you with information about our services and project-based learning opportunities.</li>
              <li>Improve our website and services.</li>
              <li>Comply with legal obligations.</li>
            </ul>
          </p>
          
          <h2>4. Data Sharing and Disclosure</h2>
          <p>
            We do not sell or rent your personal data to third parties. We may share your information with trusted third-party service providers who assist us in operating our website and conducting our business, so long as those parties agree to keep this information confidential.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure.
          </p>

          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. If you wish to exercise these rights, please contact us at the email address provided on our contact page.
          </p>
          
          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
