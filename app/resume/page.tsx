// ./app/resume/page.tsx

export const metadata = {
  title: 'Resume',
  description:
    'Resume of Paulo Machado, Senior Technical Product Manager: Oracle, Dell Technologies, Fruition. 8+ years, remote, English C2.',
}

type Experience = {
  title: string
  company: string
  location: string
  dates: string
  highlights: string[]
}

type Education = {
  program: string
  school: string
  location?: string
  year: string
}

type ProfessionalSummary = {
  text: string
}

type SkillGroup = {
  category: string
  items: string[]
}

type Achievement = {
  title: string
  description: string
}

const professionalSummary: ProfessionalSummary = {
  text: 'Senior Technical Product Manager and Product Owner with 8+ years of experience turning complex operational processes into measurable product outcomes. At Oracle I lead the Simphony POS roadmap across 24+ countries; at Fruition I cut account creation time by 44% and raised activation by 36% in consumer SaaS; at Dell Technologies I led 9+ R&D products with squads of 40+, improving decision-making efficiency by 46%. Computer engineer by training, data-driven by habit: advanced SQL, log analysis, analytics instrumentation, A/B testing and AI automation are core to how I work. Based in Fortaleza, Brazil, working remotely in English (C2).',
}

const experience: Experience[] = [
  {
    title: 'Senior Technical Product Manager',
    company: 'Oracle',
    location: 'Remote',
    dates: 'Nov 2024 – Present',
    highlights: [
      'Own the roadmap for the Simphony point-of-sale platform across 24+ countries in LATAM and EMEA, balancing regional fiscal and operational requirements with a single platform strategy.',
      'Diagnose production issues with SQL (PostgreSQL, SQLite) and log analysis, validating fixes with data before release.',
      'Automate release steps through CI/CD (Jenkins) to reduce manual effort and release risk.',
      'Run SAFe backlog governance across distributed teams, keeping epics, features and acceptance criteria aligned with engineering.',
    ],
  },
  {
    title: 'Product Manager, Consumer SaaS',
    company: 'Fruition',
    location: 'Remote',
    dates: 'Sep 2023 – Nov 2024',
    highlights: [
      'Redesigned onboarding, cutting account creation time by 44% and increasing activation by 36%.',
      'Owned subscription, retention and cancellation flows, using Amplitude instrumentation to find where users dropped and why.',
      'Led the web-to-mobile migration, keeping funnel metrics comparable across platforms.',
      'Ran continuous discovery with users and stakeholders to prioritize growth and retention work.',
    ],
  },
  {
    title: 'Senior Product Manager, R&D Products',
    company: 'Dell Technologies',
    location: 'Remote',
    dates: 'Oct 2019 – Sep 2023',
    highlights: [
      'Led product for 9+ R&D products, coordinating cross-functional squads of 40+ members.',
      'Shipped predictive models and data visualization that improved decision-making efficiency by 46%.',
      'Raised engineering quality gates with SonarQube, Jenkins and Grafana, sustaining 80%+ test coverage.',
      'Ran 100+ user interviews to ground roadmaps in evidence; delivered 85%+ of planned features on schedule.',
    ],
  },
  {
    title: 'Systems Analyst',
    company: 'Polibras Software',
    location: 'Fortaleza, Brazil',
    dates: 'Nov 2017 – Oct 2019',
    highlights: [
      'Gathered requirements and analyzed business rules for technical viability with clients and engineering.',
      'Diagnosed communication failures through shell script logs and queries across Oracle, SQL Server and PostgreSQL databases.',
      'Wrote user stories, prioritized backlogs and executed system tests, fixing failures with PL/SQL and shell scripting.',
    ],
  },
]

const education: Education[] = [
  {
    program: 'M.Sc. Computer Science, AI and Software Engineering',
    school: 'Universidade Estadual do Ceará (UECE)',
    location: 'Fortaleza',
    year: 'Expected 2026',
  },
  {
    program: 'MBA Project Management',
    school: 'Universidade Estadual do Ceará (UECE)',
    location: 'Fortaleza',
    year: 'June 2026',
  },
  {
    program: 'MBA Analytical Management (BI and Big Data)',
    school: 'Universidade de Fortaleza (UNIFOR)',
    location: 'Fortaleza',
    year: 'Nov 2021',
  },
  {
    program: 'B.Eng. Computer Engineering',
    school: 'Federal University of Ceará',
    location: 'Fortaleza, Brazil',
    year: 'July 2019',
  },
]

const certifications: string[] = [
  'CSPO and CSM, Scrum Alliance',
  'Product Management, PM3',
  'Google Analytics 4',
  'EF SET English 77/100, C2 Proficient',
  'Languages: Portuguese (native), English (C2), Spanish (B1)',
]

const skills: SkillGroup[] = [
  {
    category: 'Product',
    items: [
      'Discovery',
      'Roadmapping',
      'OKR/KPI',
      'A/B testing',
      'JTBD',
      'Risk management',
      'Backlog governance (SAFe, Scrum)',
    ],
  },
  {
    category: 'Data and analytics',
    items: [
      'Amplitude',
      'Google Analytics 4',
      'Power BI',
      'Advanced SQL',
      'PostgreSQL',
      'Oracle DB',
      'MongoDB',
    ],
  },
  {
    category: 'Technical',
    items: [
      'CI/CD',
      'Jenkins',
      'AWS',
      'Azure',
      'Solution design',
      'Log analysis',
      'APIs',
      'AI/ML tools and agent automation',
    ],
  },
]

const achievements: Achievement[] = [
  {
    title: 'Onboarding impact, Fruition',
    description:
      'Cut account creation time by 44% and increased activation by 36% in consumer SaaS through an instrumented onboarding redesign.',
  },
  {
    title: 'Decision-making efficiency, Dell Technologies',
    description:
      'Predictive models and data visualization improved decision-making efficiency by 46% across R&D product teams.',
  },
  {
    title: 'Multi-country platform delivery, Oracle',
    description:
      'Roadmap ownership for a point-of-sale platform operating in 24+ countries across LATAM and EMEA.',
  },
  {
    title: 'Delivery reliability, Dell Technologies',
    description:
      '85%+ of planned features delivered on schedule, 80%+ test coverage, 100+ user interviews informing the roadmap.',
  },
]

// ✅ FIX: define SectionTitle in this file
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 text-xl font-semibold tracking-tighter">{children}</h2>
}

export default function ResumePage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">Resume</h1>

      {/* Professional Summary */}
      <div className="mb-6">
        <SectionTitle>Professional summary</SectionTitle>
        <p className="leading-relaxed text-neutral-800 dark:text-neutral-200">
          {professionalSummary.text}
        </p>
      </div>

      {/* ✅ Button after summary (Option 2) */}
      <div className="mb-6">
        <a
          href="/paulomachado-resume.pdf"
          download
          className="inline-block rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          Download resume
        </a>
      </div>
      {/* Experience */}
      <div className="mb-10">
        <SectionTitle>Professional experience</SectionTitle>
        <div className="space-y-8">
          {experience.map((role) => (
            <div key={`${role.company}-${role.title}-${role.dates}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
                  {role.title} · {role.company}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {role.location} · {role.dates}
                </p>
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-800 dark:text-neutral-200">
                {role.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-10">
        <SectionTitle>Education</SectionTitle>
        <ul className="space-y-4">
          {education.map((edu) => (
            <li key={`${edu.school}-${edu.program}-${edu.year}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-base font-medium text-neutral-900 dark:text-neutral-100">{edu.program}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{edu.year}</p>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-200">
                {edu.school}
                {edu.location ? ` · ${edu.location}` : ''}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Certifications and languages */}
      <div className="mb-10">
        <SectionTitle>Certifications and languages</SectionTitle>
        <ul className="list-disc space-y-2 pl-5 text-neutral-800 dark:text-neutral-200">
          {certifications.map((item) => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Skills */}
      <div className="mb-10">
        <SectionTitle>Skills</SectionTitle>
        <div className="space-y-6">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-base font-medium text-neutral-900 dark:text-neutral-100">{group.category}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-800 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-10">
        <SectionTitle>Achievements</SectionTitle>
        <ul className="space-y-4">
          {achievements.map((a) => (
            <li key={a.title}>
              <p className="text-base font-medium text-neutral-900 dark:text-neutral-100">{a.title}</p>
              <p className="leading-relaxed text-neutral-800 dark:text-neutral-200">{a.description}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* What I am looking for */}
      <div>
        <SectionTitle>What I am looking for</SectionTitle>
        <p className="leading-relaxed text-neutral-800 dark:text-neutral-200">
          Remote senior Product Manager or Product Owner roles where process
          diagnosis, data and AI automation create measurable impact: AI
          products, SaaS, platforms, fintech, analytics, APIs and B2B. Based
          in Fortaleza, Brazil (UTC-3), working in English with distributed
          teams.
        </p>
      </div>
    </section>
  )
}
