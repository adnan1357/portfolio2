export const Introduction = () => (
  <section aria-labelledby="intro-title" className="bg-white dark:bg-gray-800">
    <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
      <div>
        <p className="mb-4 font-medium text-blue-700 dark:text-blue-300">Adnan Habib · London, UK</p>
        <h1 id="intro-title" className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-6xl">
          Production Application Support Engineer
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          I support trading applications at Smartodds. I investigate production incidents across APIs,
          databases and microservices, work with engineers to restore services, and automate repeatable checks.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#journey" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            View experience
          </a>
          <a href="#contact" className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700">
            Get in touch
          </a>
        </div>
      </div>
      <dl className="space-y-5 border-l-2 border-blue-200 pl-5 dark:border-blue-600">
        <div>
          <dt className="text-sm text-gray-600 dark:text-gray-300">Current company</dt>
          <dd className="font-semibold text-gray-900 dark:text-white">Smartodds</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-600 dark:text-gray-300">Degree</dt>
          <dd><a href="#education" className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">BSc Computer Science, 2:1</a></dd>
        </div>
      </dl>
    </div>
  </section>
);
