import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-black text-green-400 font-mono py-20 px-6 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl text-green-500 font-bold mb-8">
          ~/aboutMe.js
        </h2>

        <pre className="bg-gray-900 p-6 rounded-lg shadow-lg overflow-x-auto text-sm md:text-base">
{`/**
 * @author Bisnu
 * @role Aspiring Full Stack Developer
 * @location India
 */

const bisnu = {
  name: "Bisnu Prasad Samantray",
  title: "MERN Stack Developer",
  education: {
    degree: "MCA",
    college: "IGIT Sarang",
    year: "2024 – 2026"
  },
  background: [
    "B.Sc in Physics (Utkal University)",
    "Self-taught web development",
    "Problem solver @ LeetCode"
  ],
  techStack: ["React", "Tailwind CSS", "JavaScript", "Java", "MongoDB", "MySQL"],
  traits: ["Fast Learner", "Curious", "Focused", "Creative"],
  goal: "To build clean, scalable applications and contribute to real-world products."
};`}
        </pre>
      </div>
    </section>
  );
};

export default About;
