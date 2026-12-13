import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="scroll-mt-16 pt-10 pb-16 sm:pt-12 sm:pb-20 md:pt-14 md:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 font-sans bg-skills-gradient clip-path-custom-2"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">EXPERIENCE</h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto mt-3"></div>
          <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            A collection of my work experience and the roles I have taken in
            various organizations
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 sm:left-6 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-white"></div>

          {/* Experience Entries */}
          {experiences.map((experience, index) => (
            <div
              key={experience.id}
              className={`relative flex items-center mb-8 sm:mb-10 last:mb-0 ${
                index % 2 === 0 ? "md:justify-end" : "md:justify-start"
              }`}
            >
              {/* Timeline Circle */}
              <div className="absolute left-5 sm:left-6 md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 bg-white border-4 border-[#8245ec] w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full flex justify-center items-center z-10 overflow-hidden p-0.5">
                <img
                  src={experience.img}
                  alt={experience.company}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              {/* Content Section */}
              <div className="w-full pl-14 sm:pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] lg:w-[calc(50%-3rem)]">
                <div className="w-full p-4 sm:p-5 lg:p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-[1.02] md:hover:scale-[1.03]">
                  {/* Flex container for image and text */}
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    {/* Company Logo/Image */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-white rounded-md overflow-hidden p-1 flex items-center justify-center">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Role, Company Name, and Date */}
                    <div className="flex flex-col justify-between min-w-0 flex-1">
                      <div>
                        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white break-words">
                          {experience.role}
                        </h3>
                        <h4 className="text-xs sm:text-sm text-gray-300 break-words">
                          {experience.company}
                        </h4>
                      </div>
                      {/* Date at the bottom */}
                      <p className="text-xs text-gray-500 mt-1">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {experience.desc}
                  </p>
                  <div className="mt-3">
                    <h5 className="font-medium text-white text-xs sm:text-sm">
                      Skills:
                    </h5>
                    <ul className="flex flex-wrap gap-1.5 mt-2">
                      {experience.skills.map((skill, skillIndex) => (
                        <li
                          key={skillIndex}
                          className="bg-[#8245ec] text-gray-300 px-2.5 sm:px-3 py-0.5 sm:py-1 text-xs rounded-lg border border-gray-400"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
