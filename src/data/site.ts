export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: 'Saurabh Koju',
  title: 'Saurabh Koju',
  description:
    'Master’s student in Artificial Intelligence & Machine Learning at TU Darmstadt. Researching world models, generative modeling, and information theory.',
  url: 'https://saurabhkoju.com.np',
  email: 'kojusaurabh@gmail.com',
  googleAnalyticsId: 'G-90SW1342MF',
  lastfmUsername: 'mithochiya',

  epigraph: {
    quote:
      'Lord! Give us weak eyes for things of no account, and eyes of full clarity in all your truth',
    author: 'Søren Kierkegaard',
    work: '',
    isPlaceholder: false,
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog/' },
    // { label: 'Projects', href: '/projects/' }, // Uncomment when ready to add a projects page
  ] as NavItem[],

  links: [
    { label: 'Email', href: 'mailto:kojusaurabh@gmail.com' },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=zl1ICLIAAAAJ',
    },
    { label: 'GitHub', href: 'https://github.com/SaurabhKoju' },
    { label: 'Twitter', href: 'https://x.com/sandhero42' },
    // { label: 'CV', href: '/assets/pdf/CV.pdf' }, // Uncomment when ready to show CV again
  ],
};
