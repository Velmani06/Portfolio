export default function Projects() {
  const projects = [
    {
      title: "Online Book Store",
      tech: "HTML, CSS, JavaScript",
      description:
        "A responsive online book store web application that allows users to browse books, view details, and interact with a simple, user-friendly interface. This project focuses on front-end development, layout design, and basic interactivity using JavaScript.",
      link: "https://github.com/Velmani06/Online-Book-Store",
    },
    {
      title: "Prioritizing Emergency Vehicles with Traffic Density Detection",
      tech: "IoT",
      description:
        "An IoT-based system designed to detect traffic density in real time and prioritize emergency vehicles by dynamically controlling traffic signals. The project aims to reduce response time and improve road safety during emergencies.",
      link: "https://github.com/Velmani06/Prioritizing-Emergency-Vehicles-With-Traffic-Density-Detection",
    },
    {
      title: "DriveSphere – Car Rental Platform",
      tech: "React JS, Tailwind CSS",
      description:
        "A modern car rental platform built using React and Tailwind CSS. It provides vehicle listings, a clean booking interface, and a responsive design, focusing on usability and performance.",
      link: "https://github.com/Velmani06/Car-Rental-app-Drivesphere",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen py-24 bg-[#0a1a3a] text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-blue-400">
          Projects
        </h2>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-[#08152f] p-8 rounded-2xl shadow-xl border border-blue-900
                         hover:scale-105 transition duration-300 flex flex-col"
            >
              <h3 className="text-2xl font-semibold mb-3 text-white">
                {project.title}
              </h3>

              <p className="text-blue-400 font-medium mb-4">{project.tech}</p>

              <p className="text-gray-300 leading-relaxed flex-grow">
                {project.description}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-blue-400 font-semibold hover:underline"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
