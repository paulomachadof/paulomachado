import { Projects } from 'app/components/posts'

export const metadata = {
  title: 'Projects',
  description:
    'Selected product work: AI-driven support optimization and a self-hosted personal AI agent system.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
        projects
      </h1>
      <Projects />
    </section>
  )
}
