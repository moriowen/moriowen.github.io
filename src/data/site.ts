// Site-wide bits that are not section content.
// Section content lives in src/content/<section>/*.md — edit the Markdown, not this file.

export const site = {
  name: 'Atharva Mohite',
  title: 'Atharva Mohite',
  description:
    'Atharva Mohite. Software engineer working on LLM serving systems. MS CS at Georgia Tech, previously JP Morgan Chase.',
  location: 'Atlanta, GA',
};

export const links = [
  { label: 'Email', href: 'mailto:amohite8@gatech.edu' },
  { label: 'Resume', href: '/resume.pdf' },
  { label: 'GitHub', href: 'https://github.com/moriowen' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/atharva-mohite/' },
  { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&user=wMiMf_wAAAAJ' },
];

// Header lines under the name. The long version is src/content/pages/about.md.
export const tagline = [
  `I work on LLM serving, mostly the KV cache: reusing it across requests, compressing it, and
   measuring what that costs in answer quality. MS CS at Georgia Tech 🐝, after three years
   building distributed backend systems at JP Morgan Chase.`,
];

