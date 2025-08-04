import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Weather Web App",
    description:
      "A real-time weather app using public APIs. Built with HTML, CSS, JavaScript. Responsive and fast.",
    technologies: ["HTML", "CSS", "JavaScript", "REST API"],
    github: "https://github.com/Bisnu-ai/Weather_Api_project",
    live: "", // Add live link if deployed
  },
  {
    title: "Next Project Coming Soon",
    description:
      "Stay tuned for more projects as I build and scale new applications.",
    technologies: ["React", "Tailwind", "Java"],
    github: "",
    live: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-black text-green-400 font-mono py-20 px-6 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl w-full">
        <h2 className="text-3xl md:text-4xl text-green-500 font-bold mb-12 text-center">
          ~/projects
        </h2>

        <div className="grid gap-10 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-green-700 p-6 rounded-lg shadow-xl hover:border-green-400 transition-all duration-300"
            >
              <div className="mb-2 text-green-300 text-sm">
                {`project@bisnu ~ $ npm start`}
              </div>

              <h3 className="text-2xl text-green-200 font-semibold mb-3">
                {project.title}
              </h3>
              <p className="text-green-400 text-sm mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-green-800 text-green-100 px-3 py-1 rounded-full text-xs font-medium hover:bg-green-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-black border border-green-500 hover:bg-green-800 text-green-300 px-4 py-2 rounded-full text-xs transition"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-black px-4 py-2 rounded-full text-xs"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
