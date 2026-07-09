import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-cyan-400/20">

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left */}

          <div>

            <h2 className="text-2xl font-bold text-white">
              Suryansh <span className="text-cyan-400">Kumar</span>
            </h2>

            <p className="text-gray-400 mt-2">
              Data Analyst | MERN Stack Developer
            </p>

          </div>

          {/* Social */}

          <div className="flex gap-5 text-2xl">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        <hr className="border-slate-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-400 text-center">
            © {year} Suryansh Kumar. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="bg-cyan-500 hover:bg-cyan-600 p-3 rounded-full transition"
          >
            <FaArrowUp className="text-white" />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;