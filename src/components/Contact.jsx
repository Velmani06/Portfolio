export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-br from-[#08152f] to-[#0a1a3a] text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 w-full text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400">
          Let’s Connect
        </h2>

        {/* Subheading */}
        <p className="text-gray-300 max-w-2xl mx-auto mb-16 leading-relaxed">
          I’m always open to discussing new opportunities, internships,
          projects, or collaborations. Feel free to reach out — I’d love to
          connect and learn together.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          {/* Email */}
          <div
            className="bg-[#0a1a3a] p-8 rounded-2xl shadow-xl border border-blue-900
                          hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Email</h3>
            <p className="text-gray-300 break-all">velmani0006@gmail.com</p>
          </div>

          {/* LinkedIn */}
          <div
            className="bg-[#0a1a3a] p-8 rounded-2xl shadow-xl border border-blue-900
                          hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-400">
              LinkedIn
            </h3>
            <a
              href="https://linkedin.com/in/velmani-b-789984269"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:underline break-all"
            >
              linkedin.com/in/velmani-b-789984269
            </a>
          </div>

          {/* GitHub */}
          <div
            className="bg-[#0a1a3a] p-8 rounded-2xl shadow-xl border border-blue-900
                          hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-400">GitHub</h3>
            <a
              href="https://github.com/Velmani06"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:underline"
            >
              github.com/Velmani06
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-20 text-gray-400 text-sm">
          © {new Date().getFullYear()} Velmani. All rights reserved.
        </p>
      </div>
    </section>
  );
}
