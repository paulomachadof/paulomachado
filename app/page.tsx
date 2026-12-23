export default function Page() {
  return (
    <section className="flex justify-center px-6">
      <div className="w-full max-w-4xl">
        <h1 className="mb-2 text-3xl font-semibold tracking-tighter">
          Hi, I’m Paulo Machado.
        </h1>
        <p className="mb-8 text-lg text-neutral-600 dark:text-neutral-400">
          Senior Technical Product Manager | Product Owner
        </p>

        <div className="space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            I find where complex processes break, diagnose them with data, and
            own the fix end to end. Over 8+ years I have shipped B2B platforms,
            consumer SaaS and AI-driven automation at Oracle, Dell Technologies
            and Fruition, working remotely with distributed teams across Latin
            America, EMEA and the United States.
          </p>

          <ul className="list-disc space-y-3 pl-5">
            <li>
              At Oracle, I own the roadmap for the Simphony point-of-sale
              platform across 24+ countries in LATAM and EMEA, using SQL, log
              analysis and CI/CD automation to cut manual release effort and
              validate changes before they reach customers.
            </li>
            <li>
              At Fruition, I redesigned consumer SaaS onboarding and cut
              account creation time by 44% while lifting activation by 36%,
              instrumenting the funnel with Amplitude to decide from evidence,
              not opinion.
            </li>
            <li>
              At Dell Technologies, I led product for 9+ R&amp;D products with
              cross-functional squads of 40+ people. Predictive models and data
              visualization improved decision-making efficiency by 46%, with 80%+
              test coverage and 85%+ of planned features delivered on schedule.
            </li>
            <li>
              I build and run my own AI agent system, Mission Control on
              Hermes, to automate research, career monitoring, finance routines
              and follow-ups. It is my working lab for what AI automation can
              safely own, and where human review has to stay in the loop.
            </li>
          </ul>

          <p>
            My background is computer engineering, and I still work close to the
            data and the code: advanced SQL, log analysis, APIs, analytics and
            experimentation are part of my weekly toolkit. I am currently
            completing an M.Sc. in Computer Science (AI and Software
            Engineering) at UECE, and I work in English at C2 level.
          </p>

          <p>
            I am open to remote senior Product Manager and Product Owner roles
            in AI, SaaS, platforms, fintech, analytics and B2B products. If you
            are hiring for a team that needs process diagnosis, measurable
            impact and end-to-end ownership, let’s talk.
          </p>

          <p>
            <a href="/resume" className="underline">See my resume</a>
            {' · '}
            <a href="/projects" className="underline">View projects</a>
            {' · '}
            <a href="https://calendly.com/paulomachadof/call-me" target="_blank" rel="noopener noreferrer" className="underline">Book a call</a>
            {' · '}
            <a href="https://www.linkedin.com/in/paulomachadof/" target="_blank" rel="noopener noreferrer" className="underline">LinkedIn</a>
            {' · '}
            <a href="https://github.com/paulomachadof" target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
          </p>
        </div>
      </div>
    </section>
  )
}
