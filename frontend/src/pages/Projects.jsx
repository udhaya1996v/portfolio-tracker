
function Projects() {
  const projects = [
    {
      icon: "🛒",
      title: "E-Commerce Web Application",
      description:
        "A full-stack shopping application with user authentication, product listings, cart functionality and order management.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      color: "bg-blue-100",
      demo: "https://udhaya-ecommerce.netlify.app",
    },
    {
      icon: "🤖",
      title: "AI Document Q&A Chatbot",
      description:
        "An AI-powered application that allows users to upload documents and ask questions to get intelligent answers.",
      tech: ["React", "Node.js", "LLM", "RAG"],
      color: "bg-purple-100",
      demo: "https://ai-document-chatbot.netlify.app",
    },
    {
      icon: "📊",
      title: "Personal Portfolio & Coding Tracker",
      description:
        "A personal portfolio website with an interactive dashboard to track DSA problems and coding progress.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      color: "bg-indigo-100",
      github: "https://github.com/udhaya1996v/portfolio-tracker",
    },
    {
      icon: "🍲",
      title: "Food Recipe Application",
      description:
        "A recipe discovery application where users can explore delicious recipes, view ingredients and follow step-by-step cooking instructions.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Recipe API"],
      color: "bg-orange-100",
      demo: "https://voluble-pothos-c11976.netlify.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="section-padding bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            My Work
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">
            Featured Projects
          </h2>

          <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto"></div>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-7">
            Here are some applications I have developed using modern
            technologies and full-stack development concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              <div
                className={`${project.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition`}
              >
                {project.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition">
                {project.title}
              </h3>

              <p className="text-gray-600 leading-7 mb-6 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-2 rounded-lg"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {(project.demo || project.github) && (
                <div className="mt-7 pt-5 border-t border-gray-100 flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                    >
                      Live Demo →
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gray-900 text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-gray-700 transition"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
