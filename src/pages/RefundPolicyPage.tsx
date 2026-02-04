import React from 'react';
import PageHeader from '../components/PageHeader';

const RefundPolicyPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <PageHeader title="Refund & Cancellation Policy" subtitle="Our policy regarding refunds and cancellations for our services and programs." />

      <div className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 prose lg:prose-xl max-w-4xl">
          <h2>1. Overview</h2>
          <p>
            This policy outlines the terms and conditions for refunds and cancellations for services and educational programs offered by QURION TECHNOLOGY (OPC) PRIVATE LIMITED.
          </p>
          
          <h2>2. Technology Services</h2>
          <p>
            For technology services such as web development, AI solutions, etc., refund and cancellation terms will be governed by the specific contract or Statement of Work (SOW) signed for that project. Unless otherwise specified, payments for work already completed are non-refundable.
          </p>

          <h2>3. Project-Based Training Programs</h2>
          <p>
            For our educational services, including project-based learning and training programs:
            <ul>
                <li><strong>Cancellation by Participant:</strong> If a participant wishes to cancel their enrollment, a written notice must be provided. A full refund will be issued if the cancellation request is received at least 7 days before the program start date. No refund will be provided for cancellations made after the program has commenced.</li>
                <li><strong>Cancellation by Company:</strong> We reserve the right to cancel or reschedule a program due to unforeseen circumstances. In such cases, participants will be offered a choice between a full refund or enrollment in a future program.</li>
            </ul>
          </p>

          <h2>4. Processing Refunds</h2>
          <p>
            All approved refunds will be processed within 15 business days through the original method of payment.
          </p>
          
          <h2>5. Contact Us</h2>
          <p>
            If you have any questions about our Refund and Cancellation Policy, please contact us through the official channels listed on our contact page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyPage;
