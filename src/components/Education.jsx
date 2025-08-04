import React from "react";

const educationData = [
  {
    degree: "MCA (Master of Computer Application)",
    college: "Indira Gandhi Institute of Technology, Sarang",
    duration: "2024 – 2026",
    location: "Dhenkanal, India",
  },
  {
    degree: "B.Sc in Physics",
    college: "Utkal University",
    location: "Bhubaneswar, India",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-black text-green-400 font-mono py-20 px-6 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-4xl text-green-500 font-bold mb-12 text-center">
          ~/education.log
        </h2>

        <div className="relative border-l-4 border-green-700 pl-6 space-y-10">
          {educationData.map((edu, index) => (
            <div key={index} className="relative group">
              {/* Dot */}
              <div className="absolute -left-3 top-1.5 w-4 h-4 bg-green-500 rounded-full group-hover:scale-125 transition shadow-md"></div>

              {/* Entry */}
              <div className="bg-gray-900 p-5 rounded-lg border border-green-700 shadow-md hover:border-green-400 transition">
                <div className="text-sm text-green-300 mb-2">
                  {`>>> loaded: ${edu.degree.toLowerCase().replace(/ /g, "_")}`}
                </div>
                <h3 className="text-xl text-green-200 font-semibold mb-1">{edu.degree}</h3>
                <p className="text-sm text-green-400">{edu.college}</p>
                <p className="text-xs text-green-500 mt-1">
                  {edu.location} &nbsp;|&nbsp; {edu.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
