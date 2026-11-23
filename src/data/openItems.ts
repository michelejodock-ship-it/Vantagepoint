// Single source for every gap the demo papers over. Each <Todo id="..."> marker
// on a page links to its entry on open-items.html. Keep IDs in step with the
// "Vantage Point Website: Open Items" document.

export type Priority = 'Blocker' | 'High' | 'Medium' | 'Low';

export interface OpenItem {
  id: string;
  group: 'Facts and copy' | 'Proof points' | 'Brand and assets' | 'Technical';
  title: string;
  priority: Priority;
  demo: string; // what the demo shows in the meantime
  pages: string[];
}

export const openItems: OpenItem[] = [
  // Facts and copy
  { id: 'F18', group: 'Facts and copy', priority: 'Low', title: 'Should remote services and Blind Field Services be described separately, or does "statewide" cover them?', demo: '"Authorized statewide in California, including remote services"', pages: ['For DOR Staff'] },
  { id: 'F19', group: 'Facts and copy', priority: 'Low', title: 'Is the "Reintegration" program in third-party listings still offered? Should it be on the site?', demo: 'Not shown', pages: ['Find a Job'] },

  // Proof points
  { id: 'P5', group: 'Proof points', priority: 'Medium', title: 'CARF or other accreditation, if held', demo: 'Not shown', pages: ['About'] },
  { id: 'P8', group: 'Proof points', priority: 'Medium', title: 'Headshots for Eric Simon, Tracy Van Slyke and Juan Lozano, and a bio for Juan Lozano', demo: 'Initials in place of a photo', pages: ['About'] },

  // Brand and assets
  { id: 'B1', group: 'Brand and assets', priority: 'High', title: 'Replace stock photography with real clients at work, with signed releases', demo: 'Pexels stock images from brand kit v1; no model is presented as a client', pages: ['All pages except About'] },

  // Technical
  { id: 'T1', group: 'Technical', priority: 'Blocker', title: 'Form handling: which service, who receives each form, response time', demo: 'Forms show what they will ask; they do not send', pages: ['Find a Job', 'For Families', 'For Employers', 'Contact'] },
  { id: 'T2', group: 'Technical', priority: 'Medium', title: 'Donation processor, gala ticketing and sponsorship levels', demo: 'Buttons link nowhere', pages: ['Donate'] },
  { id: 'T3', group: 'Technical', priority: 'High', title: 'WCAG 2.1 AA audit and a published accessibility statement', demo: 'Not written', pages: ['Footer'] },
  { id: 'T4', group: 'Technical', priority: 'High', title: 'Privacy policy covering form data', demo: 'Not written', pages: ['Footer'] },
  { id: 'T5', group: 'Technical', priority: 'Medium', title: 'Platform: quick fixes on GoDaddy for now; decide on the new site after review. Who controls usevantagepoint.com DNS?', demo: 'Demo hosted on GitHub Pages', pages: ['Whole site'] },
  { id: 'T6', group: 'Technical', priority: 'Medium', title: 'Who maintains the site, hours available each month, and analytics', demo: 'Not decided; no analytics', pages: ['Whole site'] },
];

export const byId = Object.fromEntries(openItems.map((i) => [i.id, i]));
