const projects = [
  {
    title: 'AI-assisted project management',
    context: 'Personal project',
    description: 'Built a collaborative workspace with task assignment, live updates and AI-generated task suggestions.',
    tools: 'Next.js, Supabase, OpenAI API',
  },
  {
    title: 'Employee onboarding automation',
    context: 'Professional project',
    description: 'Connected Microsoft services through APIs and Power Automate to reduce manual steps when setting up new starters.',
    tools: 'Power Automate, Microsoft Graph API, SharePoint',
  },
];

export const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="bg-gray-50 py-16 dark:bg-gray-900 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2 id="projects-title" className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Selected projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map(({ title, context, description, tools }) => (
          <article key={title} className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <p className="mb-2 text-sm font-medium text-blue-700 dark:text-blue-300">{context}</p>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
            <p className="my-3 leading-relaxed text-gray-700 dark:text-gray-300">{description}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{tools}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
