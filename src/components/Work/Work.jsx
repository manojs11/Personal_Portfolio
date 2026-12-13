import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      className="scroll-mt-16 py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 lg:px-12 font-sans relative"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">PROJECTS</h2>

          <div className="w-24 h-1 bg-purple-500 mx-auto mt-3"></div>

          <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            A showcase of the projects I have worked on, highlighting my skills
            and experience in various technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-5 sm:gap-6 lg:gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleOpenModal(project)}
              className="flex flex-col h-full border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="p-3 sm:p-4">
                <div className="w-full aspect-[16/10] bg-[#151125] rounded-xl flex items-center justify-center overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="px-4 sm:px-5 pb-5 pt-1 flex flex-col flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 break-words">
                  {project.title}
                </h3>

                <p className="text-gray-500 mb-4 pt-1 text-xs sm:text-sm line-clamp-3 break-words">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-block bg-[#251f38] text-[11px] sm:text-xs font-semibold text-purple-500 rounded-full px-2.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-4"
          onClick={handleCloseModal}
        >
          <div
            className="bg-gray-900 rounded-xl shadow-2xl w-[95%] sm:w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <div className="flex justify-end p-3 sm:p-4">
              <button
                type="button"
                aria-label="Close modal"
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500 transition leading-none"
              >
                &times;
              </button>
            </div>

            {/* Modal Image */}
            <div className="w-full h-48 sm:h-64 md:h-72 flex justify-center items-center bg-[#151125] px-4">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="max-w-full max-h-full object-contain rounded-xl"
              />
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 break-words">
                {selectedProject.title}
              </h3>

              <p className="text-gray-400 mb-5 text-xs sm:text-sm leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-300 px-4 py-2 rounded-xl text-sm sm:text-base font-semibold text-center transition"
                >
                  View Code
                </a>

                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-xl text-sm sm:text-base font-semibold text-center transition"
                >
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;