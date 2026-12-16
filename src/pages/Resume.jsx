import resumePDF from "../assets/Udhaya_Vadivel_Sample.pdf";
function Resume() {
  const resumeSections = [
    {
      icon: "🎓",
      title: "Education",
      heading: "Master of Computer Applications (MCA)",
      description: "Postgraduate Degree",
    },
    {
      icon: "💻",
      title: "Technical Skills",
      heading: "Full Stack Development",
      description:
        "HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Express and MongoDB",
    },
    {
      icon: "🚀",
      title: "Projects",
      heading: "Practical Development Experience",
      description:
        "E-Commerce Web Application, AI Document Q&A Chatbot and Personal Portfolio & Coding Tracker",
    },
  ];

  return (
    <section
      id="resume"
      className="section-padding bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            My Professional Profile
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">My Resume</h2>

          <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto"></div>

          <p className="text-gray-600 mt-6">
            My education, technical skills and development projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-center">
            <div className="w-20 h-20 rounded-full bg-white text-blue-600 flex items-center justify-center text-3xl font-bold mx-auto mb-5">
              U
            </div>

            <h3 className="text-3xl font-bold text-white mb-2">
              Udhaya Vadivel
            </h3>

            <p className="text-blue-100 text-lg">
              Aspiring Full Stack Developer
            </p>

            <p className="text-blue-100 text-sm mt-3">
              MCA Graduate | React | Node.js | MongoDB
            </p>
          </div>

          <div className="p-8 md:p-12">
            <div className="space-y-8">
              {resumeSections.map((item, index) => (
                <div key={index} className="flex gap-5">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <div className="flex-1 border-b border-gray-100 pb-7">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h4>

                    <p className="text-blue-600 font-semibold mb-2">
                      {item.heading}
                    </p>

                    <p className="text-gray-600 leading-7">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <a
                href={resumePDF}
                download="Udhaya-Vadivel-Resume.pdf"
                className="inline-flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
              >
                📄 Download My Resume ↓
              </a>

              <p className="text-sm text-gray-400 mt-4">
                Download my resume in PDF format.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
