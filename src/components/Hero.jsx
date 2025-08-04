import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

// Dummy image URL for now
const imageUrl = "https://via.placeholder.com/300x300.png?text=Profile";

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12 bg-black text-green-400 font-mono"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* ==== Left: Profile Image ==== */}
        <div className="flex justify-center md:justify-end">
          <div className="relative group border-4 border-green-400 p-2 rounded-full shadow-md">
            {imgError ? (
              <div className="w-72 h-72 bg-gray-800 text-center flex items-center justify-center rounded-full">
                <span className="text-sm text-red-400">Image failed to load</span>
              </div>
            ) : (
              <img
                src={imageUrl}
                alt="Profile"
                onError={() => setImgError(true)}
                className="rounded-full w-72 h-72 object-cover hover:scale-105 transition-transform duration-300 shadow-inner"
              />
            )}
            <div className="absolute -top-3 -left-3 w-5 h-5 bg-green-500 rounded-full animate-pulse shadow"></div>
          </div>
        </div>

        {/* ==== Right: Text Info ==== */}
        <div className="text-center md:text-left">
          <p className="text-sm text-green-300 mb-2">~$ whoami</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bisnu Prasad Samantray<span className="text-green-500">_</span>
          </h1>

          <TypeAnimation
            sequence={[
              "MERN Stack Developer",
              2000,
              "Java Enthusiast",
              2000,
              "Terminal Coder",
              2000,
              "Code Visionary",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-xl md:text-2xl text-green-300"
          />

          <p className="mt-6 text-green-400 text-md md:text-lg leading-relaxed">
            I'm passionate about building scalable web apps and solving real-world problems through code and logic. Let’s shape the future of tech.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="/Bisnu-Prasad-Samantray_Cv-6.pdf"
              download
              className="bg-green-600 hover:bg-green-500 text-black px-6 py-2 rounded-full font-medium transition"
            >
              Download CV
            </a>
            <a
              href="https://github.com/Bisnu-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-full"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/bisnu-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-6 py-2 rounded-full"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
