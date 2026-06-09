export default function Page() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-sm text-pink-300 backdrop-blur-md">
          🚀 AI-Powered Scholarship Discovery Platform
        </div>

        <h1 className="mx-auto max-w-6xl text-6xl font-extrabold leading-tight md:text-8xl">
          Find Your
          <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Dream University
          </span>
          With AI
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl text-gray-400">
          Discover scholarships, professors, research opportunities, and top
          universities across China, Japan, Thailand, and the UK.
        </p>
      </div>
    </section>
  );
}