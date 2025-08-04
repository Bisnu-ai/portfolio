import React from "react";

const skills = {
  "Frontend": ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  "Backend & Languages": ["Java", "C", "C++", "JavaScript"],
  "Database": ["MySQL", "MongoDB"],
  "Tools": ["Git", "GitHub"],
  "Platforms": ["LeetCode"],
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-black text-green-400 font-mono py-20 px-6 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl w-full">
        <h2 className="text-3xl md:text-4xl text-green-500 font-bold mb-12 text-center">
          ~/skills
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="border border-green-700 p-6 rounded-lg shadow-lg bg-gray-900 hover:border-green-400 transition-all duration-300"
            >
              <h3 className="text-xl text-green-400 mb-4">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="bg-green-800 text-green-100 px-4 py-1 rounded-full text-xs md:text-sm font-semibold tracking-wide shadow-sm hover:bg-green-700 hover:scale-105 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
