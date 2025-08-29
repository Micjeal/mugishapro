import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import profile from "../../assets/profile.jpg";

interface IServiceCard {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title, icon }) => (
  <Tilt
    glareEnable
    tiltEnable
    tiltMaxAngleX={30}
    tiltMaxAngleY={30}
    glareColor="#aaa6c3"
  >
    <div className="max-w-[250px] w-full xs:w-[250px]">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
      >
        <div className="bg-tertiary flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] px-12 py-5">
          <img
            src={icon}
            alt="web-development"
            className="h-16 w-16 object-contain"
          />

          <h3 className="text-center text-[20px] font-bold text-white">
            {title}
          </h3>
        </div>
      </motion.div>
    </div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <div className="flex flex-col md:flex-row items-center gap-8 mt-4">
        <motion.div 
          variants={fadeIn("left", "", 0.1, 1)}
          className="w-full md:w-1/3 lg:w-1/4"
        >
          <div className="relative w-56 h-56 mx-auto md:mx-0 group">
            <div className="absolute inset-0 rounded-full overflow-hidden transition-all duration-700 group-hover:scale-110 group-hover:shadow-[0_0_30px_10px_rgba(236,72,153,0.4)]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full mix-blend-overlay"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden transition-transform duration-700 group-hover:scale-105">
                <img 
                  src={profile}
                  alt="MUGISHA MICHEAL"
                  className="w-full h-full object-cover scale-110 transition-transform duration-700 group-hover:scale-100"
                  style={{
                    filter: 'contrast(1.05) saturate(1.1)',
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                    transformStyle: 'preserve-3d',
                  }}
                />
              </div>
            </div>
            <div className="absolute -inset-2 border-2 border-secondary/80 rounded-full animate-pulse group-hover:opacity-0 transition-opacity duration-500"></div>
            <div className="absolute inset-0 rounded-full border-4 border-primary/30 transition-all duration-700 group-hover:border-primary/60 group-hover:shadow-[0_0_40px_15px_rgba(236,72,153,0.2)]"></div>
          </div>
        </motion.div>
        
        <motion.div 
          variants={fadeIn("right", "", 0.1, 1)}
          className="w-full md:w-2/3 lg:w-3/4"
        >
          <p className="text-secondary text-[17px] leading-[30px]">
            {config.sections.about.content}
          </p>
        </motion.div>
      </div>

      <div className="mt-20 flex flex-wrap gap-10 max-sm:justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
