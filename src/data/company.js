export const values = [
  { title: 'Transparent', text: 'Clear scope, honest estimates, and open reporting on progress and payments.' },
  { title: 'Reliable', text: 'We say what we will do, and then do it, on the dates we agreed.' },
  { title: 'Craft-minded', text: 'Clean code, tested features, and software that is easy to maintain.' },
  { title: 'Long-term', text: 'We want to be the team you keep working with, not a one-off vendor.' },
]

// Full-team photo shown on the About page.
export const teamPhoto = '/images/team/team.jpg'

// Replace [Name Surname] with real names (until then each card shows just the role). Fill in names, photos (e.g. '/images/team/jane.jpg'), and LinkedIn URLs.
export const team = [
  { name: '[Name Surname]', role: 'CEO & Co-Founder', photo: null, linkedin: '#' },
  { name: '[Name Surname]', role: 'CTO', photo: null, linkedin: '#' },
  { name: '[Name Surname]', role: 'Lead Developer', photo: null, linkedin: '#' },
  { name: '[Name Surname]', role: 'UI/UX Design Lead', photo: null, linkedin: '#' },
]

export const processSteps = [
  {
    title: 'Discover',
    text: 'We learn about your goals, users, and challenges. We ask a lot of questions now so there are fewer surprises later.',
    timing: 'about 1 week',
    gets: ['A written summary of goals and requirements', 'A list of risks and open questions'],
  },
  {
    title: 'Plan',
    text: 'We define the solution, the roadmap, and the project scope, and agree what is in the first release and what can wait.',
    timing: '1 to 2 weeks',
    gets: ['Scope, timeline, and a fixed estimate', 'Technical approach and a first design direction'],
  },
  {
    title: 'Build',
    text: 'We design, code, test, and iterate in short cycles. You see working software at every demo, not just status reports.',
    timing: 'depends on scope',
    gets: ['A demo every one to two weeks', 'Code reviews and automated tests on every change'],
  },
  {
    title: 'Launch & Grow',
    text: 'We launch, monitor, and keep improving. After release we provide ongoing support and help the product evolve.',
    timing: 'ongoing',
    gets: ['A smooth release and a handover document', 'Monitoring, bug fixes, and a roadmap for what is next'],
  },
]

export const communication = [
  { title: 'One point of contact', text: 'A named project lead answers your questions and keeps the team focused on your priorities.' },
  { title: 'Shared workspace', text: 'A task board, a chat channel, and a staging site you can open any time, with no waiting for status emails.' },
  { title: 'Regular reviews', text: 'Short weekly check-ins and a demo at the end of each cycle, so changes in direction are cheap.' },
]
