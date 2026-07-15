import { FaBriefcase, FaCalendarAlt, FaCode } from "react-icons/fa";

const experiences = [
  {
    company: "Intern Nexus TechHub Patna",
    role: "MERN Stack Developer Intern",
    duration: "45 Days",
    technologies: "React.js • Node.js • Express.js • MongoDB • Tailwind CSS",
    description:
      "Built responsive full-stack web applications, integrated REST APIs, managed MongoDB databases, and developed modern user interfaces using React and Tailwind CSS.",
  },

  {
    company: "Oasis Infobyte",
    role: "Data Analytics & Python Projects",
    duration: "Present",
    technologies: "Python • SQL • Power BI • Excel • Pandas",
    description:
      "Created dashboards, cleaned and analyzed datasets, and built multiple portfolio projects focused on data visualization and business insights.",
  },
];

function Experience() {
  return (
    <section id="experience" className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Experience</span>
          </h2>

          <p className="text-gray-400 mt-4">
            My internship experience and hands-on projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
            >
              <div className="flex items-center gap-3 mb-5">
                <FaBriefcase className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {exp.role}
                  </h3>

                  <p className="text-cyan-400">
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-400 mb-4">
                <FaCalendarAlt />
                <span>{exp.duration}</span>
              </div>

              <div className="flex items-start gap-3 text-gray-300 mb-5">
                <FaCode className="mt-1 text-cyan-400" />
                <span>{exp.technologies}</span>
              </div>

              <p className="text-gray-300 leading-7">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;