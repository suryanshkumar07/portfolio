import mern from "../assets/certificates/mern.png";
import python from "../assets/certificates/python.png";

const certificates = [
  {
    title: "MERN Stack Internship",
    issuer: "Intern Nexus TechHub Patna",
    date: "2025",
    image: mern,
    file: mern,
  },
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "YBI Foundation",
    date: "2025",
    image: python,
    file: python,
  },
];

function Certificates() {
  return (
    <section id="certificates" className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Certificates</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Certifications and internships that strengthened my technical
            skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-contain bg-white p-4"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="text-cyan-400 mt-2">{item.issuer}</p>

                <p className="text-gray-400 mb-6">{item.date}</p>

                <div className="flex gap-4">
                  <a
                    href={item.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition"
                  >
                    👁 View
                  </a>

                  <a
                    href={item.file}
                    download
                    className="flex-1 text-center border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black py-2 rounded-lg transition"
                  >
                    ⬇ Download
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

export default Certificates;