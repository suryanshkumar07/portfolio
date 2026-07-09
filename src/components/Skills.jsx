import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
  FaChartBar,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiPandas,
  SiNumpy,
} from "react-icons/si";

const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
  },
  {
    name: "React.js",
    icon: <FaReact />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
  },
  {
    name: "Express.js",
    icon: <SiExpress />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
  },
  {
    name: "Python",
    icon: <FaPython />,
  },
  {
    name: "Power BI",
    icon: <FaChartBar />,
  },
  {
    name: "Pandas",
    icon: <SiPandas />,
  },
  {
    name: "NumPy",
    icon: <SiNumpy />,
  },
  {
    name: "Git & GitHub",
    icon: <FaGitAlt />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to build modern web applications,
            analyze data, and solve real-world problems.
          </p>
        </motion.div>

        {/* Skills Grid */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-cyan-400/20
                rounded-2xl
                p-6
                flex
                flex-col
                items-center
                justify-center
                hover:border-cyan-400
                hover:-translate-y-2
                hover:shadow-lg
                hover:shadow-cyan-500/20
                transition-all
                duration-300
              "
            >
              <div className="text-5xl text-cyan-400 mb-4">
                {skill.icon}
              </div>

              <h3 className="text-white text-lg font-semibold text-center">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;