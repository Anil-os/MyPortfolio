"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "Integrating GenAI into applications and building intelligent digital tools.",
    by: "AI-Powered Web Development",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 1,
    testimonial: "Creating smooth, responsive interfaces using HTML, CSS, JavaScript, React, and Next.js.",
    by: "Frontend Engineering",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 2,
    testimonial: "Designing modern layouts, prototypes, and components using Figma and design systems.",
    by: "UI/UX Design",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 3,
    testimonial: "Using Python, SQL, Excel, and Power BI to analyze and visualize data.",
    by: "Data Analytics & Insights",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 4,
    testimonial: "Managing APIs, databases, backend logic, Prisma ORM, PostgreSQL, MySQL, and MongoDB.",
    by: "Full-Stack Development",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 5,
    testimonial: "Frontend: HTML, CSS, JavaScript, React, Next.js, Tailwind",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 6,
    testimonial: "Backend: Node.js, Prisma, Express, PHP",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 7,
    testimonial: "Databases: PostgreSQL, MySQL, MongoDB",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 8,
    testimonial: "AI Tools: GenAI integration, prompt engineering, workflow automation",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 9,
    testimonial: "Design: Figma, UI kits, component systems, UX research",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 10,
    testimonial: "I'm Anil Kumar, a developer who blends AI-powered web development, modern UI/UX design, and data-driven problem solving to create fast, intelligent, and visually polished digital experiences.",
    by: "About Me",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 11,
    testimonial: "I build applications where AI, automation, and clean design work together — transforming ideas into fully functional products.",
    by: "My Approach",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 12,
    testimonial: "Dora AI Copilot – an intelligent assistant designed to streamline workflows, enhance productivity, and support AI-powered decision-making.",
    by: "Featured Project",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 13,
    testimonial: "BeastDrive Website – a dynamic, performance-focused platform built for the organization, showcasing modern UI, responsive components, and optimized frontend architecture.",
    by: "Featured Project",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 14,
    testimonial: "With strong foundations in Next.js, Tailwind, Prisma, PostgreSQL, Python, SQL, and JavaScript, I bring both engineering depth and design sensitivity to every project.",
    by: "Technical Foundation",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 15,
    testimonial: "I use AI tools to accelerate development, generate features, optimize UX, and craft seamless user interactions.",
    by: "AI Integration",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 16,
    testimonial: "Data: Python, Pandas, Power BI, SQL",
    by: "Tech Stack",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 17,
    testimonial: "Soft Skills: Creativity, problem-solving, adaptability, strategic thinking",
    by: "Skills",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 18,
    testimonial: "To develop intelligent, AI-enhanced, and beautifully designed digital products that redefine how users interact with technology.",
    by: "My Vision",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  },
  {
    tempId: 19,
    testimonial: "I continuously explore how Generative AI, modern frontend systems, and advanced UI/UX patterns can reshape the way users experience the web.",
    by: "Innovation Focus",
    imgSrc: "/c0f052ba-d92e-4ff9-8b3f-0e5d84f7d5dd-removebg-preview.png"
  }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  position, 
  testimonial, 
  handleMove, 
  cardSize 
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter 
          ? "z-10 bg-primary text-primary-foreground border-primary" 
          : "z-0 bg-card text-card-foreground border-border hover:border-primary/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px hsl(var(--border))" : "0px 0px 0px 0px transparent"
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-border"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={`${testimonial.by.split(',')[0]}`}
        className="mb-4 h-14 w-12 bg-muted object-cover object-top"
        style={{
          boxShadow: "3px 3px 0px hsl(var(--background))"
        }}
      />
      <h3 className={cn(
        "text-base sm:text-xl font-medium",
        isCenter ? "text-primary-foreground" : "text-foreground"
      )}>
        "{testimonial.testimonial}"
      </h3>
      <p className={cn(
        "absolute bottom-8 left-8 right-8 mt-2 text-sm italic",
        isCenter ? "text-primary-foreground/80" : "text-muted-foreground"
      )}>
        - {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-muted/30"
      style={{ height: 600 }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};