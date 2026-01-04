export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 bg-[#0a1a3a] text-white flex items-center"
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-blue-400">
          About Me
        </h2>

        {/* Content Card */}
        <div className="bg-[#08152f] p-10 md:p-12 rounded-2xl shadow-2xl text-gray-300 space-y-6 leading-relaxed text-lg">
          <p>
            Hello! I’m{" "}
            <span className="text-blue-400 font-semibold">Velmani</span>, a
            final-year{" "}
            <span className="text-blue-400 font-semibold">
              B.Tech Information Technology
            </span>{" "}
            student at{" "}
            <span className="text-blue-400 font-semibold">
              Karpagam College of Engineering
            </span>
            , graduating in{" "}
            <span className="text-blue-400 font-semibold">2026</span>. I am
            passionate about technology, problem-solving, and creating
            meaningful software solutions.
          </p>

          <p>
            I aspire to become a professional{" "}
            <span className="text-blue-400">software developer</span>, building
            innovative applications and systems that solve real-world problems.
            I enjoy transforming ideas into practical software solutions and
            continuously improving my technical skills by learning new
            technologies.
          </p>

          <p>
            I enjoy exploring innovative ideas, applying logical thinking to
            challenges, and staying updated with the latest trends in software
            development. I thrive in collaborative environments and value
            projects that encourage learning, creativity, and teamwork.
          </p>

          <p>
            Beyond academics, I actively explore new technologies, solve
            programming challenges, and experiment with creative solutions. My
            goal is to grow into a skilled software developer who combines
            strong technical expertise with innovative thinking to build
            impactful software for the future.
          </p>
        </div>
      </div>
    </section>
  );
}
