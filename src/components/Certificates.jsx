const certificates = [
  {
    title: "Data Analytics Internship",
    issuer: "Unified Mentor",
    date: "2025",
  },
  {
    title: "MERN Stack Internship",
    issuer: "Intern Nexus TechHub",
    date: "2025",
  },
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    date: "2025",
  },
  {
    title: "SQL for Data Analytics",
    issuer: "Infosys Springboard",
    date: "2025",
  },
  {
    title: "Power BI",
    issuer: "Infosys Springboard",
    date: "2025",
  },
  {
    title: "Machine Learning",
    issuer: "Coursera / Infosys Springboard",
    date: "2025",
  },
];

function Certificates() {
  return (
    <section id="certificates" className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Certificates</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Certifications and internships that strengthened my technical skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {certificates.map((certificate, index) => (

            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white">
                {certificate.title}
              </h3>

              <p className="text-cyan-400 mt-3">
                {certificate.issuer}
              </p>

              <p className="text-gray-400 mt-2">
                {certificate.date}
              </p>
            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;