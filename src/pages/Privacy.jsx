import { PageHero, usePageTitle } from '../components/ui'
import { site } from '../site'

// TODO: this is a starting draft. Have it reviewed by someone qualified in the
// Philippine Data Privacy Act of 2012 (RA 10173) before launch, and name your
// Data Protection Officer if you are required to have one.
const LAST_UPDATED = 'November 13, 2026'

export default function Privacy() {
  usePageTitle('Privacy policy')

  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead={`Last updated: ${LAST_UPDATED}`} />

      <section className="section section--flush-top">
        <div className="container prose">
          <p>
            This policy explains what personal information {site.name} collects through this website, why we
            collect it, and how you can control it. We handle personal information in line with the Data Privacy Act
            of 2012 (Republic Act No. 10173) of the Philippines.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Contact form:</strong> your name, email address, company name (optional), the service you are
              interested in, and the message you write.
            </li>
            <li>
              <strong>Job application form:</strong> your name, country, work authorization, email address, phone
              number, the languages you speak, your resume, and any extra contact details you choose to share. Resumes
              are stored privately and are only available to the recruitment team.
            </li>
          </ul>
          <p>We only collect what you type into these forms. We do not ask for sensitive personal information.</p>

          <h2>Why we use it</h2>
          <ul>
            <li>To reply to your enquiry and discuss a possible project.</li>
            <li>To review your job application and contact you about it.</li>
          </ul>
          <p>We do not sell your information or use it for unrelated marketing.</p>

          <h2>Who can see it</h2>
          <p>
            Only {site.name} team members who need it to respond to you. We may use trusted service providers (for
            example, email and form-handling services) to receive and store messages; they may only use the
            information to provide that service to us.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for as long as needed to respond and for any resulting project. We keep job
            applications for up to 12 months so we can consider you for future roles, unless you ask us to delete
            them sooner.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask to see the information we hold about you, correct it, or have it deleted. You can also
            withdraw your consent at any time. To do any of these, email us at{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>. If you believe your data has been mishandled, you may
            also contact the National Privacy Commission.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}
            <br />
            {site.address}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  )
}
