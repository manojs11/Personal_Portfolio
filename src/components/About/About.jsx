import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile.png';

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-10 lg:px-12 font-sans mt-2 sm:mt-4 md:mt-6"
    >
      <div className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-8 lg:gap-10">
        {/* Left Side */}
        <div className="w-full md:w-1/2 min-w-0 text-center md:text-left">
          {/* Greeting */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight break-words">
            Manoj S
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 sm:mb-4 text-[#8245ec] leading-tight min-h-[3rem] sm:min-h-0 break-words">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Java Fullstack Developer',
                'Spring Boot Developer',
                'React JS Developer',
                'Frontend Developer',
                'Backend Developer'
                
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-sm sm:text-base text-gray-400 mb-6 mt-4 leading-relaxed">
            I am an aspiring Java Full Stack Developer with a strong foundation in Java, Spring Boot,
            and modern web technologies. Skilled in both front-end and back-end development,
            I work with HTML, CSS, JavaScript, React JS, MySQL, and RESTful APIs to build responsive and scalable web applications.
            Passionate about learning new technologies, solving problems, and developing efficient software solutions through real-world projects.
          </p>
          {/* Resume Button */}
          <a
            href="/Manoj_S_Resume.pdf"
            download="Manoj_S_Resume.pdf"
            className="inline-block text-white py-2.5 sm:py-3 px-6 sm:px-8 rounded-full mt-1 sm:mt-2 text-sm sm:text-base font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}
          >
            DOWNLOAD CV
          </a>

        </div>
        {/* Right Side */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-[22rem] xl:h-[22rem] shrink-0 border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Manoj S"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
