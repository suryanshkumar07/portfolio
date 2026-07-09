import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-white">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Let's connect and discuss opportunities, collaborations, or projects.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}

          <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-white mb-8">
              Get in Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-5">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <div>
                  <h4 className="text-white font-semibold">Email</h4>
                  <p className="text-gray-400">
                    suryanshsahay258@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FaPhone className="text-cyan-400 text-2xl" />
                <div>
                  <h4 className="text-white font-semibold">Phone</h4>
                  <p className="text-gray-400">
                    +91 9341602946
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <div>
                  <h4 className="text-white font-semibold">Location</h4>
                  <p className="text-gray-400">
                    Patna, Bihar, India
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-white mb-8">
              Connect With Me
            </h3>

            <div className="space-y-5">

              <a
                href="https://github.com/suryanshkumar07"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-cyan-500 transition"
              >
                <FaGithub className="text-2xl text-white" />
                <span className="text-white">
                  GitHub
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/suryansh-kumar0409"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-cyan-500 transition"
              >
                <FaLinkedin className="text-2xl text-white" />
                <span className="text-white">
                  LinkedIn
                </span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;