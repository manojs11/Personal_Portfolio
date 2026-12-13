// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="scroll-mt-16 pt-10 pb-16 sm:pt-12 sm:pb-20 md:pt-14 md:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 font-sans bg-skills-gradient clip-path-custom"
  >
    <div className="max-w-5xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">SKILLS</h2>
        <div className="w-20 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium max-w-2xl mx-auto">
          A collection of my technical skills and expertise honed through various projects and experiences
        </p>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 py-4 sm:py-6">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-900 backdrop-blur-md p-4 sm:p-5 lg:p-6 w-full min-w-0 rounded-2xl border border-white 
            shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-400 mb-4 text-center">
              {category.title}
            </h3>

            {/* Skill Items - 3 per row on larger screens */}
            <Tilt
              key={category.title}
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5 w-full">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 bg-transparent border-2 border-gray-700 rounded-3xl py-1.5 px-2.5 text-center min-w-0"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 shrink-0 object-contain"
                    />
                    <span className="text-xs sm:text-sm text-gray-300 leading-tight break-words">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </Tilt>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
