export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Paulo Machado about senior product management and product ownership roles.',
}

export default function ContactPage() {
  return (
    <section className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Contact</h1>

      <p className="mb-4 text-neutral-600 dark:text-neutral-400">
        I am open to remote senior Product Manager and Product Owner roles, and
        to conversations about AI automation, SaaS platforms and data-driven
        product work.
      </p>

      <p className="mb-6 text-neutral-600 dark:text-neutral-400">
        Based in Fortaleza, Brazil (UTC-3). I work in English (C2) and
        Portuguese, and I usually reply within one business day.
      </p>

      <ul className="space-y-3">
        <li>
          <a
            href="https://www.linkedin.com/in/paulomachadof/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            LinkedIn: linkedin.com/in/paulomachadof
          </a>
        </li>

        <li>
          <a
            href="mailto:paulomachadof3@gmail.com"
            className="underline hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            Email: paulomachadof3@gmail.com
          </a>
        </li>

        <li>
          <a
            href="https://calendly.com/paulomachadof/call-me"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            Book a 30-minute call
          </a>
        </li>

        <li>
          <a
            href="https://github.com/paulomachadof"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            GitHub: github.com/paulomachadof
          </a>
        </li>
      </ul>
    </section>
  )
}
