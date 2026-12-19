const skills = [
  { category: 'Production support', tools: 'Linux, Kubernetes, Docker, Service Fabric, Grafana, Kibana' },
  { category: 'Data and integrations', tools: 'PostgreSQL, Microsoft SQL Server, REST and SOAP APIs, webhooks' },
  { category: 'Automation and releases', tools: 'Python, n8n, Power Automate, Jenkins, Azure DevOps' },
];

export const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="bg-white py-16 dark:bg-gray-800">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2 id="skills-title" className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Technical skills</h2>
      <dl className="grid gap-6 md:grid-cols-3">
        {skills.map(({ category, tools }) => (
          <div key={category} className="border-t-2 border-blue-200 pt-4 dark:border-blue-600">
            <dt className="font-semibold text-gray-900 dark:text-white">{category}</dt>
            <dd className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{tools}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
