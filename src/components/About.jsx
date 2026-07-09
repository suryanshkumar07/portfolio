import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaDatabase,
  FaChartLine,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >

          <h2 className="text-5xl font-bold text-white">

            About{" "}
            <span className="text-cyan-400">
              Me
            </span>

          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Passionate Data Analyst and MERN Stack Developer with strong
            problem-solving skills and a keen interest in building
            data-driven applications.
          </p>

        </motion.div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-cyan-400/20
            rounded-3xl
            p-8
            hover:border-cyan-400
            transition
            "
          >

            <h3 className="text-3xl font-bold text-white mb-6">
              Who I Am
            </h3>

            <p className="text-gray-300 leading-8 mb-6">

              I'm <span className="text-cyan-400 font-semibold">
                Suryansh Kumar
              </span>, a passionate BCA graduate interested in
              Data Analytics, Power BI, Python, SQL and Full Stack
              Web Development.

            </p>

            <p className="text-gray-300 leading-8 mb-6">

              I enjoy transforming raw data into meaningful insights,
              creating interactive dashboards, and developing
              modern web applications using the MERN Stack.

            </p>

            <p className="text-gray-300 leading-8">

              My goal is to build impactful digital products while
              continuously learning emerging technologies in
              Data Analytics and Software Development.

            </p>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >

            {/* Education */}

            <div
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-cyan-400/20
              rounded-2xl
              p-6
              hover:border-cyan-400
              transition
              "
            >

              <div className="flex items-center gap-4">

                <FaUserGraduate className="text-3xl text-cyan-400" />

                <div>

                  <h3 className="text-xl font-semibold text-white">
                    Education
                  </h3>

                  <p className="text-gray-400 mt-1">
                    Bachelor of Computer Applications (BCA)
                  </p>

                  <p className="text-gray-500">
                    Amity University Patna
                  </p>

                </div>

              </div>

            </div>

            {/* Skills */}

            <div
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-cyan-400/20
              rounded-2xl
              p-6
              hover:border-cyan-400
              transition
              "
            >

              <div className="flex items-center gap-4">

                <FaLaptopCode className="text-3xl text-cyan-400" />

                <div>

                  <h3 className="text-xl font-semibold text-white">
                    Web Development
                  </h3>

                  <p className="text-gray-400 mt-1">
                    React • Node.js • Express • MongoDB • Tailwind CSS
                  </p>

                </div>

              </div>

            </div>

            {/* Data Analytics */}

            <div
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-cyan-400/20
              rounded-2xl
              p-6
              hover:border-cyan-400
              transition
              "
            >

              <div className="flex items-center gap-4">

                <FaDatabase className="text-3xl text-cyan-400" />

                <div>

                  <h3 className="text-xl font-semibold text-white">
                    Data Analytics
                  </h3>

                  <p className="text-gray-400 mt-1">
                    Python • SQL • Power BI • Excel • Pandas
                  </p>

                </div>

              </div>

            </div>

            {/* Career Goal */}

            <div
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-cyan-400/20
              rounded-2xl
              p-6
              hover:border-cyan-400
              transition
              "
            >

              <div className="flex items-center gap-4">

                <FaChartLine className="text-3xl text-cyan-400" />

                <div>

                  <h3 className="text-xl font-semibold text-white">
                    Career Goal
                  </h3>

                  <p className="text-gray-400 mt-1">
                    Seeking opportunities as a Data Analyst or Full Stack
                    Developer to contribute to real-world business solutions.
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;