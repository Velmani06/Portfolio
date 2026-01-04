export default function Skills() {
  const skills = [
    "C",
    "Java",
    "SQL",
    "HTML",
    "CSS",
    "JavaScript",
    "React js",
    "MongoDB",
    "Excel",
    "Git & GitHub",
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-24 bg-[#08152f] text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-14 text-blue-400">
          Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-[#0a1a3a] border border-blue-400 rounded-xl py-6 text-center text-lg font-medium text-blue-300
                         hover:bg-blue-400 hover:text-white hover:scale-105 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>

        {/* Optional Description */}
        <p className="mt-16 text-gray-300 max-w-3xl leading-relaxed">
          These skills represent my foundation in programming, web development,
          and recent technologies. I continuously work on improving them through
          hands-on projects, practice, and learning new tools.
        </p>
      </div>
    </section>
  );
}
