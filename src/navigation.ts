import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      href: getPermalink('/about'),
    },
    {
      text: 'Projects',
      href: getPermalink('/projects'),
    },
    {
      text: 'Pods',
      href: getPermalink('/pods'),
    },
    {
      text: 'Research',
      href: getPermalink('/research'),
    },
    {
      text: 'Science Sunday',
      href: getPermalink('/science-sunday'),
    },
  ],
  actions: [
    {
      text: 'Community',
      href: 'https://discord.com/invite/smarter',
      target: '_blank',
      icon: 'tabler:brand-discord',
      variant: 'primary',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Explore',
      links: [
        { text: 'About SwS', href: getPermalink('/about') },
        { text: 'Projects', href: getPermalink('/projects') },
        { text: 'Pods', href: getPermalink('/pods') },
        { text: 'Research', href: getPermalink('/research') },
      ],
    },
    {
      title: 'Community',
      links: [
        { text: 'Science Sunday', href: getPermalink('/science-sunday') },
        { text: 'Join Us', href: getPermalink('/join') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Privacy', href: getPermalink('/privacy') }],
  socialLinks: [
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/smarterwithscience' },
    { ariaLabel: 'Discord', icon: 'tabler:brand-discord', href: 'https://discord.com/invite/smarter' },
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'https://x.com/SmarterWithSci' },
  ],
  footNote: `
    Science for communities, by communities. Made with 💜 by the SwS community.
  `,
};
