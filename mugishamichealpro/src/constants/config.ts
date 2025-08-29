type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "MUGISHA MICHEAL",
    fullName: "MUGISHA MICHEAL",
    email: "mugishamicheal@gmail.com",
  },
  hero: {
    name: "MUGISHA MICHEAL",
    p: ["I am a software developer and Ai Automation Engineer using the N8N software and also a Full Stack Developer"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "About Me",
      h2: "MUGISHA MICHEAL",
      content: `I’m a software developer with expertise in web development, backend systems, 
      and AI automation with n8n. I create tailored solutions that connect technology with real business needs whether
       that’s building scalable web apps, automating workflows, or developing custom integrations.`,
    },
    experience: {
      p: "What I Do",
      h2: "Some of my services",
      
    },
    
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories and live demos in it. It reflects my
    ability to solve complex problems, work with different technologies,
    and manage projects effectively.`,
    },
  },
};
