import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center pt-28 pb-20 px-6"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center"
      >
        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-20"></div>

            <img
              src={profile}
              alt="Suryansh Kumar"
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-2xl shadow-cyan-500/40"
            />
          </div>
        </div>

        {/* Content */}
        <div className="text-center lg:text-left">
          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Suryansh Kumar
          </h1>

          <div className="text-2xl md:text-3xl text-white font-semibold mt-6 h-10">
            <Typewriter
              words={[
                "Data Analyst",
                "Power BI Developer",
                "Python Developer",
                "MERN Stack Developer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </div>

          <p className="text-gray-300 text-lg leading-8 mt-6 max-w-xl mx-auto lg:mx-0">
            Passionate about transforming raw data into meaningful insights
            using Python, SQL, Excel, Power BI and Machine Learning. I enjoy
            building modern full-stack web applications and interactive
            dashboards that solve real-world problems.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-5 mt-8">
            <a
              href="/Resume.pdf"
              download
              className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition duration-300 shadow-lg shadow-cyan-500/30"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="px-8 py-4 rounded-xl border-2 border-cyan-400 text-white hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              View Projects
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-6 mt-8 text-3xl">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
            <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-2xl p-6 text-center hover:border-cyan-400 transition">
              <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
              <p className="text-gray-300 mt-2">Projects</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-2xl p-6 text-center hover:border-cyan-400 transition">
              <h3 className="text-3xl font-bold text-cyan-400">2</h3>
              <p className="text-gray-300 mt-2">Internships</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-2xl p-6 text-center hover:border-cyan-400 transition">
              <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
              <p className="text-gray-300 mt-2">Certificates</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;