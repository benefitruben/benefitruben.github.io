// Site configuration
export const SITE = {
  title: 'Ludi Forma',
  description: 'Révolutionnez votre onboarding avec Ludi Forma - la solution innovante pour une intégration fluide et engageante de vos nouvelles recrues.',
  url: 'https://yourdomain.com',
  author: 'Ludi Forma Team',
} as const;

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Capabilities', href: '/capabilities' },
  { name: 'Use Cases', href: '/use-cases' },
  { name: 'Facilities', href: '/facilities' },
  { name: 'Request Quote', href: '/rfq' },
  { name: 'Documentation', href: '/documentation' },
] as const;

export const SOCIAL_LINKS = {
  linkedin: 'https://linkedin.com/company/yourcompany',
  twitter: 'https://twitter.com/yourcompany',
  facebook: 'https://facebook.com/yourcompany',
} as const;

