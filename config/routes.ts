export const routes = [
  {
    path: '/',
    component: '@/layouts/LandingLayout',
    layout: false,
    routes: [
      {
        path: '/',
        component: './Landing',
      },
      {
        path: '/pricing',
        component: './Pricing',
      },
      {
        path: '/collabs',
        component: './Collabs',
      },
      {
        path: '/collabs-terms',
        component: './CollabsTerms',
      },
      {
        path: '/paye-calculator',
        component: './PayeCalculator',
      },
      {
        path: '/get-started',
        component: './GetStarted',
      },
      {
        path: '/industries',
        component: './Industries',
      },
      {
        path: '/industries/:slug',
        component: './Industries/Detail',
      },
      {
        path: '/etims',
        component: './Etims',
      },
      {
        path: '/base-one',
        component: './Products/BaseOne',
      },
      {
        path: '/biashara-ai',
        component: './Products/BiasharaAI',
      },
      {
        path: '/custom',
        redirect: '/base-custom',
      },
      {
        path: '/contact',
        component: './Contact',
      },
      {
        path: '/base-duka',
        component: './Products/Duka',
      },
      {
        path: '/base-pesa',
        component: './Products/Pesa',
      },
      {
        path: '/base-bandu',
        component: './Products/Bandu',
      },
      {
        path: '/base-mteja',
        component: './Products/Mteja',
      },
      {
        path: '/base-smart-reja',
        redirect: '/biashara-ai',
      },
      {
        path: '/base-dala',
        component: './Products/Dala',
      },
      {
        path: '/base-custom',
        component: './Products/Custom',
      },
      {
        path: '/privacy',
        component: './Privacy',
      },
      {
        path: '/terms',
        component: './Terms',
      },
      {
        path: '/*',
        component: './404',
      },
    ],
  },
];
