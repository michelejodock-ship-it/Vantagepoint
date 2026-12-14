// Contact facts and figures used across the site, confirmed by Vantage Point
// on November 23, 2026. Change them here and every page updates.

export const contact = {
  phone: '(760) 666-8397',
  phoneHref: 'tel:+17606668397',
  email: 'contact@usevantagepoint.com',
  street: '2011 Palomar Airport Road',
  city: 'Carlsbad, CA 92011',
  hours: 'Monday to Friday, 9:00 a.m. to 5:00 p.m.',
  appointment: 'Visits by appointment',
};

// Homepage figures. Each label says what is counted and for which year.
export const stats = [
  { num: '1,000', unit: '+', label: 'People placed in integrated, competitive jobs since 2020' },
  { pre: '$', num: '50K', unit: '+', label: 'Average yearly earnings of clients placed in 2025' },
  { num: '9.2', unit: '/10', label: 'Average client rating on the 2025 exit survey' },
  { num: '61', unit: '%', label: 'Clients placed in 2025 still in their job after three months' },
];

// Web3Forms: every form emails contact@usevantagepoint.com.
export const forms = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '9d143f2d-d80c-4fc5-85a6-8b8a2c0b3f28',
};

export const employers = ['Vizient', 'SDMTS', 'UC San Diego Health', 'YMCA', 'LEGOLAND California', 'General Atomics', 'Various retailers'];

export const nav = [
  { href: 'find-a-job.html', label: 'Find a Job', key: 'job' },
  { href: 'for-families.html', label: 'For Families', key: 'families' },
  { href: 'for-employers.html', label: 'For Employers', key: 'employers' },
  { href: 'for-dor-staff.html', label: 'For DOR Staff', key: 'dor' },
  { href: 'results.html', label: 'Results', key: 'results' },
  { href: 'about.html', label: 'About', key: 'about' },
];
