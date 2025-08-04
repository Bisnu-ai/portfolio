import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black text-green-400 font-mono py-20 px-6 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-3xl w-full text-left">
        <h2 className="text-3xl md:text-4xl text-green-500 font-bold mb-10 text-center">
          ~/contact.sys
        </h2>

        <div className="space-y-5 text-sm md:text-base">
          <p>
            <span className="text-green-300">const</span>{" "}
            <span className="text-green-500">email</span> ={" "}
            <span className="text-green-200">"sambunu2003@gmail.com"</span>;
          </p>

          <p>
            <span className="text-green-300">const</span>{" "}
            <span className="text-green-500">phone</span> ={" "}
            <span className="text-green-200">"+91 7855******"</span>;
          </p>

          <p>
            <span className="text-green-300">const</span>{" "}
            <span className="text-green-500">linkedin</span> ={" "}
            <a
              href="https://linkedin.com/in/bisnu-ai"
              target="_blank"
              rel="noreferrer"
              className="text-green-200 underline hover:text-green-100"
            >
              "linkedin.com/in/bisnu-ai"
            </a>
            ;
          </p>

          <p>
            <span className="text-green-300">const</span>{" "}
            <span className="text-green-500">github</span> ={" "}
            <a
              href="https://github.com/Bisnu-ai"
              target="_blank"
              rel="noreferrer"
              className="text-green-200 underline hover:text-green-100"
            >
              "github.com/Bisnu-ai"
            </a>
            ;
          </p>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-green-300">{`> send --message`}</p>
          <form
            action="https://formsubmit.co/sambunu2003@gmail.com"
            method="POST"
            className="space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full bg-gray-900 text-green-200 border border-green-700 rounded-md px-4 py-2 focus:outline-none focus:border-green-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              className="w-full bg-gray-900 text-green-200 border border-green-700 rounded-md px-4 py-2 focus:outline-none focus:border-green-500"
            />
            <textarea
              name="message"
              placeholder="Enter your message..."
              rows="4"
              required
              className="w-full bg-gray-900 text-green-200 border border-green-700 rounded-md px-4 py-2 focus:outline-none focus:border-green-500"
            ></textarea>
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-600 text-black px-6 py-2 rounded-full transition"
            >
              sendMessage()
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
