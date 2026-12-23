import { Projects } from 'app/components/posts'

export const metadata = {
  title: 'Projects',
  description:
    'Selected product work: AI-driven support optimization and a self-hosted personal AI agent system.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-4 tracking-tighter">
        Projects
      </h1>
      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        Selected work that shows how I diagnose problems, build with data, and
        measure the result.
      </p>
      <Projects />
    </section>
  )
}
