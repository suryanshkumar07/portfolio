import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import cafe from "../assets/projects/cafe.png";
import mern1 from "../assets/projects/mern1.png";
import mern2 from "../assets/projects/mern2.png";
import data1 from "../assets/projects/data1.png";
import data2 from "../assets/projects/data2.png";
import data3 from "../assets/projects/data3.png";

const projects = [
  {
  title: "Cafe Order Dashboard",
  image: cafe,
  description:
    "A full-stack Cafe Order Dashboard built using React, Node.js, Express.js, MongoDB, JWT Authentication and Tailwind CSS. It allows secure login, order management, responsive dashboard, and an intuitive user interface for efficient cafe operations.",
  tech: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "Tailwind CSS",
  ],
  github: "https://github.com/suryanshkumar07/cafe-order-dashboard",
  live: "https://cafe-order-dashboard-sk07-9rdohrww9-suryanshkumar07s-projects.vercel.app/",
  status: "Completed",
},
  {
    title: "Employee Management System",
    image: mern1,
    description:
      "A modern employee management system with authentication and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
    status: "Coming Soon",
  },
  {
    title: "E-Commerce Website",
    image: mern2,
    description:
      "An e-commerce application with product management, cart and authentication.",
    tech: ["React", "Express", "MongoDB"],
    github: "#",
    live: "#",
    status: "Coming Soon",
  },
  {
    title: "Sales Dashboard",
    image: data1,
    description:
      "Interactive sales dashboard built using Power BI and SQL.",
    tech: ["Power BI", "SQL", "Excel"],
    github: "#",
    live: "#",
    status: "Coming Soon",
  },
  {
    title: "HR Analytics Dashboard",
    image: data2,
    description:
      "HR analytics dashboard to monitor employee performance and attrition.",
    tech: ["Power BI", "Excel"],
    github: "#",
    live: "#",
    status: "Coming Soon",
  },
  {
    title: "Financial Dashboard",
    image: data3,
    description:
      "Financial dashboard with KPIs and business insights.",
    tech: ["Power BI", "Python", "SQL"],
    github: "#",
    live: "#",
    status: "Coming Soon",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some of my MERN Stack and Data Analytics projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-3xl overflow-hidden hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
            >

              <div className="relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover hover:scale-110 transition duration-500"
                />

                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    project.status === "Completed"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 text-black"
                  }`}
                >
                  {project.status}
                </span>

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((item) => (

                    <span
                      key={item}
                      className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded-full text-sm border border-cyan-400/20"
                    >
                      {item}
                    </span>

                  ))}

                </div>

                <div className="flex gap-3">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;