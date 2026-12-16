function Home() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-16"
    >
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold text-sm mb-6">
            Welcome to my portfolio
          </span>

          <p className="text-blue-600 font-semibold mb-3">Hello, I'm</p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Udhaya Vadivel
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">
            Full Stack Developer
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-8 max-w-xl">
            I build modern, responsive web applications using React, JavaScript,
            Node.js and MongoDB. I enjoy creating useful applications and
            solving problems.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 text-base font-semibold text-white shadow-md hover:bg-blue-700 transition"
            >
              View My Projects <span>→</span>
            </a>

            <a
              href="#resume"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-blue-600 bg-white px-7 text-base font-semibold text-blue-600 hover:bg-blue-50 transition"
            >
              View Resume
            </a>
          </div>
        </div>

        {/* Right Profile Card */}
        <div className="flex justify-center">
          <div className="w-full max-w-sm rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-xl">
            <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-5xl font-bold text-white">
              A
            </div>

            <h3 className="mb-2 text-2xl font-bold text-gray-900">
              Udhaya Vadivel{" "}
            </h3>

            <p className="mb-7 font-medium text-blue-600">
              Aspiring Software Developer
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-3xl font-bold text-blue-600">3+</p>
                <p className="mt-1 text-sm text-gray-600">Projects</p>
              </div>

              <div className="rounded-xl bg-indigo-50 p-5">
                <p className="text-3xl font-bold text-indigo-600">8+</p>
                <p className="mt-1 text-sm text-gray-600">Skills</p>
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              Learning • Building • Improving
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
