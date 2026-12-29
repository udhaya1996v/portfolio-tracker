function About() {
  const details = [
    {
      icon: "🎓",
      title: "Education",
      description: "Master of Computer Applications (MCA)",
      color: "bg-blue-50",
      iconColor: "bg-blue-100",
    },
    {
      icon: "💻",
      title: "Experience",
      description: "Fresher – Entry Level Developer",
      color: "bg-purple-50",
      iconColor: "bg-purple-100",
    },
    {
      icon: "🚀",
      title: "Career Goal",
      description: "Become a skilled Full Stack Developer",
      color: "bg-indigo-50",
      iconColor: "bg-indigo-100",
    },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Get to know me
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">About Me</h2>

          <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-lg text-gray-600 leading-8">
            I am a passionate Full Stack Developer interested in building
            modern, responsive and user-friendly web applications. I enjoy
            learning new technologies, developing creative solutions and solving
            programming problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {details.map((item, index) => (
            <div
              key={index}
              className={`${item.color} rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300`}
            >
              <div
                className={`${item.iconColor} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6`}
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
