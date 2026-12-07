
export default function Home() {
  const features = [
    {
      title: 'Responsive Design',
      description: 'Create layouts that work on all screen sizes.',
    },
    {
      title: 'Flexbox',
      description: 'Arrange elements using flexible layouts.',
    },
    {
      title: 'CSS Grid',
      description: 'Build powerful two-dimensional layouts.',
    },
  ];

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="flex flex-col items-center gap-8 rounded-xl bg-gray-100 p-8 md:flex-row">

        <div className="flex-1">
          <h1 className="text-4xl font-bold">
            Welcome to Frontend Lab
          </h1>

          <p className="mt-4 text-gray-600">
            Learn modern frontend development with React,
            Tailwind CSS, Flexbox and Grid.
          </p>

          <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white">
            Get Started
          </button>
        </div>

        <div className="flex-1 rounded-lg bg-blue-200 p-12 text-center">
          <h2 className="text-2xl font-bold">Frontend Development</h2>
        </div>

      </section>

      {/* Features Grid */}
      <section>
        <h2 className="mb-6 text-3xl font-bold">
          Our Features
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-6">
          {features.map((feature, index) => (
            <div key={index} className="rounded-lg border p-6 shadow-sm">
              <h3 className="text-xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}