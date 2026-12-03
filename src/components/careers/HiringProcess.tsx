import { careersStyles } from '@/styles/pages/careers.styles';

const STEPS = [
  { title: 'Apply', text: 'Submit the application form with your resume.' },
  { title: 'Review', text: 'Our recruiting team reviews your application.' },
  { title: 'Interview', text: 'If it is a fit, we invite you to interview.' },
  { title: 'Offer', text: 'Successful candidates receive an offer.' },
];

export function HiringProcess() {
  return (
    <div style={careersStyles.process}>
      {STEPS.map((step, i) => (
        <div key={step.title} style={careersStyles.processStep}>
          <div style={careersStyles.processNum}>{i + 1}</div>
          <h3 style={{ color: '#0a1f44', fontSize: '1.0625rem' }}>{step.title}</h3>
          <p style={{ color: '#6b7891', fontSize: '0.9375rem', marginTop: '0.375rem' }}>
            {step.text}
          </p>
        </div>
      ))}
    </div>
  );
}