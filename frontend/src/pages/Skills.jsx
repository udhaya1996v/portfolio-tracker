function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      icon: "🎨",
      color: "bg-blue-100",
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 75 },
        { name: "React", level: 70 },
        { name: "Tailwind CSS", level: 75 },
      ],
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      color: "bg-purple-100",
      skills: [
        { name: "Node.js", level: 65 },
        { name: "MongoDB", level: 60 },
      ],
    },
    {
      title: "Programming Language",
      icon: "💻",
      color: "bg-indigo-100",
      skills: [{ name: "Java", level: 65 }],
    },
  ];

  return (
    <section
      id="skills"
      className="section-padding bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            What I Know
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">
            Technical Skills
          </h2>

          <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto"></div>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-7">
            Technologies and tools I use to build modern web applications and
            solve programming problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`${group.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}
                >
                  {group.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {group.title}
                </h3>
              </div>

              <div className="space-y-7">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">
                        {skill.name}
                      </span>

                      <span className="text-sm font-semibold text-blue-600">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
