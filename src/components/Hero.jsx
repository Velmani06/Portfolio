import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 min-h-screen flex items-center bg-gradient-to-br from-[#08152f] to-[#0a1a3a]"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            Hi, I'm <span className="text-blue-400">Velmani B</span>
          </h1>

          <p className="text-lg text-gray-300 mb-8">
            Aspiring Software Developer passionate about building modern and
            user-friendly applications.
          </p>

          <a
            href="#contact"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-lg text-white font-semibold transition"
          >
            Contact Me
          </a>
        </div>

        <div className="flex justify-center">
          <img
            src={profile}
            alt="Velmani"
            className="w-80 h-80 rounded-full object-cover border-4 border-blue-400 shadow-xl hover:scale-105 transition"
          />
        </div>
      </div>
    </section>
  );
}
