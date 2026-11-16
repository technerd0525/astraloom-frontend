// Case studies. Each entry gets its own page at /work/<slug>.
// Images live in public/images/work/. Content carried over from the previous site.

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI' },
  { id: 'cloud', label: 'Cloud' },
]

export const caseStudies = [
  {
    slug: 'minami-ai',
    category: 'ai',
    label: 'AI platform',
    image: '/images/work/minami-ai.jpg',
    gradient: 'linear-gradient(135deg, #46278a, #9a4be0)',
    title: 'Minami.ai',
    client: 'Minami.ai · AI platform',
    summary: 'A fast, accessible, mobile-first frontend for an AI platform, built with Astro and Tailwind CSS.',
    problem:
      'Minami.ai needed a modern web frontend that loads quickly, ranks well in search, and works for every visitor, including people using keyboards and screen readers.',
    built:
      "We built the site with Astro, using its island architecture so only the interactive parts ship JavaScript. Layouts are responsive and mobile-first with Tailwind CSS, and Headless UI provides fully accessible, customizable components.",
    result:
      'A high-performance, SEO-optimized site that meets accessibility standards and gives a consistent experience across devices. It is live at minami.ai.',
    tech: ['Astro', 'Tailwind CSS', 'Headless UI', 'TypeScript', 'Vite'],
    duration: '5 months',
    teamSize: 3,
    liveUrl: 'https://minami.ai/',
  },
  {
    slug: 'descript',
    category: 'web',
    label: 'Web platform',
    image: '/images/work/descript.jpg',
    gradient: 'linear-gradient(135deg, #34248f, #6a45f0)',
    title: 'Descript',
    client: 'Descript · Media software',
    summary: 'A fast Next.js web application with headless CMS content from Builder.io, deployed behind Nginx.',
    problem:
      "Descript's marketing team needed to publish and change content quickly without waiting on engineering, while keeping the site fast and reliable.",
    built:
      'We built the application on Next.js, integrated Builder.io as a headless CMS for dynamic content, styled it with Emotion, and deployed and tuned it with Nginx for performance.',
    result:
      'A production-ready web application where content can be managed visually and pages stay fast. It is live at descript.com.',
    tech: ['Next.js', 'Builder.io', 'Emotion', 'Nginx', 'TypeScript'],
    duration: '6 months',
    teamSize: 4,
    liveUrl: 'https://www.descript.com/',
  },
  {
    slug: 'qalorie',
    category: 'mobile',
    label: 'Mobile app',
    image: '/images/work/qalorie.jpg',
    gradient: 'linear-gradient(135deg, #1f3f8a, #3b76ea)',
    title: 'Qalorie',
    client: 'Qalorie · Health & fitness',
    summary: 'A weight-loss health app with social features, video calls, live chat, and payments, on iOS and Android.',
    problem:
      'Qalorie wanted one app where people could track weight loss, call and chat with each other, and share their progress, with sign-up, payments, and media handled end to end.',
    built:
      'We built the app in React Native with Redux and Saga, and the backend in Node.js and MongoDB with AWS S3 for media. It includes Firebase social login (Facebook, Apple, Google, email), CometChat video and voice calls, live chat, push notifications, a social feed with image and video posts, comments, likes and following, PayPal and Stripe payments, and Google Analytics and AppsFlyer tracking.',
    result: 'The app shipped on both the App Store and Google Play.',
    tech: ['React Native', 'Redux', 'Node.js', 'MongoDB', 'AWS', 'Firebase', 'CometChat', 'Stripe'],
    duration: '10 months',
    teamSize: 6,
    liveUrl: 'https://play.google.com/store/apps/details?id=com.qalorieapp',
  },
  {
    slug: 'food-network-kitchen',
    category: 'mobile',
    label: 'Mobile app',
    image: '/images/work/food-network-kitchen.jpg',
    gradient: 'linear-gradient(135deg, #5a1f55, #c54a92)',
    title: 'Food Network Kitchen',
    client: 'Food Network · Media & food',
    summary: 'A multi-language recipe app with third-party recipe data, push notifications, and in-app payments.',
    problem:
      'Food Network Kitchen needed a mobile app that brings recipes and ingredients together for an international audience, with paid features.',
    built:
      'We built the app in React Native with Redux and TypeScript, integrated third-party APIs for recipes and ingredients, added push notifications with Firebase Cloud Messaging, multi-language support, and Stripe and PayPal payments.',
    result: 'A smooth recipe experience with full recipe management, published on Google Play.',
    tech: ['React Native', 'Redux', 'TypeScript', 'Firebase', 'Stripe', 'PayPal', 'i18n'],
    duration: '8 months',
    teamSize: 5,
    liveUrl: 'https://play.google.com/store/apps/details?id=com.maz.combo208',
  },
  {
    slug: 'hellobible',
    category: 'ai',
    label: 'AI mobile app',
    image: '/images/work/hellobible.jpg',
    gradient: 'linear-gradient(135deg, #14465f, #2aa2cc)',
    title: 'HelloBible',
    client: 'HelloBible · Faith & wellbeing',
    summary: 'A spiritual companion app with an LLM-powered chatbot for Bible Q&A, daily reflections, and guidance.',
    problem:
      'HelloBible wanted to give people personal, contextual answers to Bible questions and daily reflections, available any time on their phone.',
    built:
      'We built a cross-platform React Native app with an AI chatbot backed by an LLM, a conversational chat interface with real-time streaming responses, Firebase authentication and user profiles, push notifications, and offline storage.',
    result: 'The app is published on Google Play with a responsive chat experience that works offline.',
    tech: ['React Native', 'Firebase', 'AI / LLM', 'Node.js', 'Push notifications'],
    duration: '7 months',
    teamSize: 3,
    liveUrl: 'https://play.google.com/store/apps/details?id=com.hellobible.app',
  },
  {
    slug: 'going-solo',
    category: 'mobile',
    label: 'iOS app',
    image: '/images/work/going-solo.jpg',
    gradient: 'linear-gradient(135deg, #1f3f8a, #3b76ea)',
    title: 'Going Solo',
    client: 'Going Solo · Travel',
    summary: 'A social iOS app that helps solo travelers find each other, plan trips, and chat in real time.',
    problem:
      'Solo travelers had no easy way to find nearby people, groups, and hangouts, or to plan trips together.',
    built:
      'We built the core modules in Swift, SwiftUI and UIKit: Nearby (travelers, groups, hangouts), Trips (create, join and manage plans), Matching (a premium buddy finder), Feed (country pages, posts, journals), and Chat. Firebase handles authentication and real-time sync, with offline caching and push notifications.',
    result: 'The app is live on the App Store.',
    tech: ['Swift', 'SwiftUI', 'UIKit', 'Firebase', 'Core Data'],
    duration: '9 months',
    teamSize: 4,
    liveUrl: 'https://apps.apple.com/us/app/going-solo-travel-friends/id1671515758',
  },
  {
    slug: 'gamdom',
    category: 'web',
    label: 'Web platform',
    image: '/images/work/gamdom.jpg',
    gradient: 'linear-gradient(135deg, #3a2788, #7552ec)',
    title: 'Gamdom',
    client: 'Gamdom · Online gaming',
    summary: 'A dark-themed, responsive gaming frontend with reusable components for Crash, Dice, and Slots.',
    problem:
      'Gamdom needed a frontend that performs smoothly under heavy traffic and supports several games on desktop and mobile.',
    built:
      'We built reusable UI components for multiple games (Crash, Dice, Slots) on the MERN stack with Material UI and Redux, with a clean, modern dark theme and full responsive design.',
    result: 'A fast, scalable gaming experience across desktop and mobile. It is live at gamdom.com.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Material UI', 'Redux'],
    duration: '10 months',
    teamSize: 6,
    liveUrl: 'https://gamdom.com/',
  },
  {
    slug: 'roadstar-truck-repair',
    category: 'web',
    label: 'Website',
    image: '/images/work/roadstar-truck-repair.jpg',
    gradient: 'linear-gradient(135deg, #34248f, #6a45f0)',
    title: 'Roadstar Truck Repair',
    client: 'Roadstar Truck Repair · Automotive services',
    summary: 'A fast WordPress website with service pages, online appointment booking, and Google Maps.',
    problem:
      'Roadstar needed a professional online presence where customers could find their services and book repairs without calling.',
    built:
      'We designed and built a responsive WordPress site with Elementor, including service pages, online appointment booking, contact forms, and Google Maps integration, optimized for speed, SEO, and mobile.',
    result: 'Customers can now find Roadstar and book appointments online. The site is live.',
    tech: ['WordPress', 'Elementor', 'PHP', 'Google Maps API'],
    duration: '2 months',
    teamSize: 2,
    liveUrl: 'https://roadstartruckrepair.com/contact/',
  },
  {
    slug: 'haxmediapartners',
    category: 'web',
    label: 'Website & branding',
    image: '/images/work/haxmediapartners.jpg',
    gradient: 'linear-gradient(135deg, #46278a, #9a4be0)',
    title: 'HaxMediaPartners',
    client: 'HaxMediaPartners · Media agency',
    summary: 'Logo, website design, and a custom WordPress theme for a media agency portfolio site.',
    problem: 'HaxMediaPartners needed a brand identity and a portfolio website to present their work.',
    built:
      'We started with creative work, designing the logo and website mockups, then built the site in WordPress with a custom, responsive theme.',
    result: 'A complete brand and portfolio website, from logo to launch. It is live at haxmediapartners.com.',
    tech: ['WordPress', 'PHP', 'CSS', 'JavaScript', 'Photoshop'],
    duration: '3 months',
    teamSize: 2,
    liveUrl: 'https://haxmediapartners.com/',
  },
]

export const industries = [
  'Fintech', 'Healthcare', 'E-commerce & retail', 'Education', 'Logistics', 'Startups & SaaS',
]
