import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://willownguyen2111.github.io',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'Willow’s Universe',
      description: 'An engineering notebook on data, systems, and what I learn along the way.',
      favicon: '/assets/images/favicon.png',
      customCss: ['./src/styles/notebook.css'],
      components: {
        SiteTitle: './src/components/NotebookTitle.astro',
        PageTitle: './src/components/NotebookPageTitle.astro',
        ThemeProvider: './src/components/DarkThemeProvider.astro',
      },
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        styleOverrides: {
          borderRadius: '0',
          codeFontFamily: '"JetBrains Mono", monospace',
        },
      },
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'About', link: '/about/' },
        { label: 'Databases', items: [
          { label: 'Overview', link: '/Databases/' },
          { label: 'SQL joins reference', link: '/Databases/sql-joins/' },
        ] },
        { label: 'Data Warehousing', items: [
          { label: 'Overview', link: '/Data-Warehousing/' },
          { label: 'How data gets built', link: '/Data-Warehousing/how-data-gets-built/' },
        ] },
        { label: 'CLI & Linux', items: [
          { label: 'Overview', link: '/CLI-Linux/' },
          { label: 'Linux CLI cheatsheet', link: '/CLI-Linux/linux-cli-cheatsheet/' },
          { label: 'Crontab basics', link: '/CLI-Linux/crontab-basics/' },
        ] },
        { label: 'Operating Systems', items: [
          { label: 'Overview', link: '/OS/' },
          { label: 'OS fundamentals', link: '/OS/fundamentals/' },
        ] },
        { label: 'Programming', items: [
          { label: 'Overview', link: '/Programming/' },
          { label: 'OOP overview', link: '/Programming/oop-overview/' },
          { label: 'Python', link: '/Programming/python/' },
        ] },
        { label: 'Explorations', link: '/Explorations/' },
        { label: 'TIL', link: '/TIL/' },
        { label: 'Contributor guide', link: '/contributor-guide/' },
      ],
    }),
  ],
});
