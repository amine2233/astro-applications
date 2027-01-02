// Single source of truth for the apps listed on the site.
// `npm run new-app -- <slug> "<Name>"` appends an entry here automatically.
export const apps = [
  {
    slug: 'markpages',
    name: 'Markpages',
    nameFr: 'Markpages',
  },
  {
    slug: 'link-clipper',
    name: 'Link Clipper',
    nameFr: 'Link Clipper',
  },
  {
    slug: 'qr-editor',
    name: 'QR Editor',
    nameFr: 'QR Editor',
  },
  {
    slug: 'subtitle-ia',
    name: 'Subtitles',
    nameFr: 'Sous-titres',
  },
  {
    slug: 'sudoku-ia',
    name: 'Sudoku IA',
    nameFr: 'Sudoku IA',
  },
  {
    slug: 'quizlounge',
    name: 'QuizLounge',
    nameFr: 'QuizLounge',
  },
  {
    slug: 'pass-application',
    name: 'PassApplication',
    nameFr: 'PassApplication',
    // Explicit sidebar: the app has guides and reference sections besides the standard pages.
    sidebar: [
      { slug: 'pass-application' },
      { slug: 'pass-application/usage' },
      {
        label: 'Guides',
        translations: { fr: 'Guides' },
        items: [{ autogenerate: { directory: 'pass-application/guides' } }],
      },
      {
        label: 'Reference',
        translations: { fr: 'Référence' },
        items: [{ autogenerate: { directory: 'pass-application/reference' } }],
      },
      { slug: 'pass-application/help' },
      { slug: 'pass-application/privacy' },
      { slug: 'pass-application/eula' },
      { slug: 'pass-application/license' },
      { slug: 'pass-application/about' },
    ],
  },
];
