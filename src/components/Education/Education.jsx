import React from "react";
import { education } from "../../constants"; // Import the education data

const Education = () => {
  return (
    <section
      id="education"
      className="scroll-mt-16 pt-10 pb-16 sm:pt-12 sm:pb-20 md:pt-14 md:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 font-sans bg-skills-gradient clip-path-custom-3"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">EDUCATION</h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto mt-3"></div>
          <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            My education has been a journey of learning and development. Here are the details of my academic background
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 sm:left-6 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-white"></div>

          {/* Education Entries */}
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className={`relative flex items-center mb-8 sm:mb-10 last:mb-0 ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* Timeline Circle */}
              <div className="absolute left-5 sm:left-6 md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 bg-white border-4 border-[#8245ec] w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full flex justify-center items-center z-10 overflow-hidden p-0.5">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              {/* Content Section */}
              <div className="w-full pl-14 sm:pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] lg:w-[calc(50%-3rem)]">
                <div className="w-full p-4 sm:p-5 lg:p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-[1.02] md:hover:scale-[1.03]">
                  {/* Flex container for image and text */}
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    {/* School Logo/Image */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-white rounded-md overflow-hidden p-1 flex items-center justify-center">
                      <img
                        src={edu.img}
                        alt={edu.school}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Degree, School Name, and Date */}
                    <div className="flex flex-col justify-between min-w-0 flex-1">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-white break-words">
                          {edu.degree}
                        </h3>
                        <h4 className="text-xs sm:text-sm text-gray-300 break-words mt-0.5">
                          {edu.school}
                        </h4>
                      </div>
                      {/* Date at the bottom */}
                      <p className="text-xs text-gray-500 mt-1">
                        {edu.date}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-gray-400 font-bold">
                    Grade: {edu.grade}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {edu.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
