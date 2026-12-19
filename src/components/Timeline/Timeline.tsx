const experiences = [
  {
    company: 'Smartodds Ltd',
    title: 'Production Application Support Engineer',
    period: 'Oct 2025 – Present',
    description: [
      'Provide second-line production support to traders and business users, coordinating incident response with software and infrastructure teams.',
      'Trace issues across APIs, upstream data, microservices and databases using SQL, Linux, Kubernetes, Grafana and Kibana.',
      'Automate routine checks with Python, n8n and Power Automate. Support release checks and post-deployment validation.',
    ],
  },
  {
    company: 'Intexx Consultancy',
    title: 'Technical Support Engineer',
    period: 'Jan 2025 – Aug 2025',
    description: [
      'Gathered client requirements and built, tested and deployed a replacement construction-site reporting workflow.',
      'Supported applications on Azure and Cloudflare and built API integrations using Python, FastAPI and webhooks.',
    ],
  },
  {
    company: 'Integrella Ltd',
    title: 'Production Support Engineer',
    period: 'Jun 2022 – Dec 2024',
    description: [
      'Provided second-line support for NHS integration platforms, tracing delayed and failed messages with REST and SOAP APIs, SQL and application logs.',
      'Coordinated incident resolution with engineering teams, supported Azure-hosted services and built automated health checks.',
    ],
  },
  {
    company: 'Swiss Watch Buyer Ltd',
    title: 'Sales Associate',
    period: 'Jul 2021 – May 2022',
    description: [
      'Managed client enquiries and sales follow-ups, maintaining records in the CRM and coordinating handovers.',
    ],
  },
];

export const Timeline = () => (
  <section id="journey" aria-labelledby="experience-title" className="bg-gray-50 py-16 dark:bg-gray-900 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2 id="experience-title" className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Experience</h2>
      <ol className="border-t border-gray-200 dark:border-gray-700">
        {experiences.map(({ company, title, period, description }) => (
          <li key={company} className="grid gap-3 border-b border-gray-200 py-7 dark:border-gray-700 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
            <div>
              <p className="font-semibold text-blue-700 dark:text-blue-300">{company}</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{period}</p>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-gray-700 dark:text-gray-300">
                {description.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
