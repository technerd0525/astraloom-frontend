// Open roles are managed in the admin dashboard and loaded from the API.

export const perks = [
  { title: 'Remote and flexible', text: 'Set your own general schedule around agreed meetings and deadlines.' },
  { title: 'A team around you', text: 'Work with a pod of developers who handle delivery, so you can learn without carrying everything alone.' },
  { title: 'Real client work', text: 'Join client meetings, see requirements turn into shipped features, and build your portfolio.' },
  { title: 'A path to grow', text: 'Strong performance can lead to a CTO conversation and an engineering role.' },
]

export const hiringSteps = [
  { title: 'Apply', text: 'Fill in the application form with a short note about the work you enjoy.' },
  { title: 'Interview', text: 'A relaxed conversation about your experience and what you want to learn.' },
  { title: 'Offer', text: 'You receive a written offer and our collaboration agreement to review.' },
  { title: 'Onboarding', text: 'A 15 to 30 day onboarding where you meet the team and join your first projects.' },
]

export const workAuthorizationOptions = [
  'Citizen or permanent resident of my country',
  'Authorized to work as a remote contractor',
  'Valid work visa or permit',
  'Need visa sponsorship',
  'Other (explain in contact info)',
]

export const employmentTypeLabels = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  freelance: 'Freelance',
  internship: 'Internship',
}

export function postedLabel(job) {
  const value = job?.publishedAt || job?.createdAt
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

// Short labels shown as tags on job cards and the job page.
export function jobTags(job) {
  const tags = [employmentTypeLabels[job.employmentType], job.remote ? 'Remote' : job.location, job.department]
  if (job.remote && job.location && job.location.toLowerCase() !== 'remote') tags.push(job.location)
  return [...new Set([...tags, ...(job.tags || [])].filter(Boolean))]
}

export const RESUME_ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
export const RESUME_MAX_MB = 10
