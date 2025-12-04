"use client";

import React from "react";
import Component from "@/components/portfolio-hero";
import { StaggerTestimonials } from "@/components/stagger-testimonials";
import { Gallery4, Gallery4Props } from "@/components/gallery4";
import DisplayCards from "@/components/ui/display-cards";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";

const projectsData: Gallery4Props = {
  title: "PROJECTS",
  description:
    "Discover how I leverage modern web technologies to build exceptional digital experiences. These projects showcase real-world applications and my technical expertise.",
  items: [
    {
      id: "dora-ai",
      title: "Dora AI Copilot",
      description:
        "An intelligent assistant designed to streamline workflows, enhance productivity, and support AI-powered decision-making. Built with advanced AI integration and modern web technologies.",
      href: "https://dora-ai-copilot.vercel.app/",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "beastdrive",
      title: "BeastDrive Website",
      description:
        "A dynamic, performance-focused platform showcasing modern UI, responsive components, and optimized frontend architecture. Built for speed and user experience.",
      href: "https://beastdrive.vercel.app/",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "ui-design",
      title: "Modern UI/UX Projects",
      description:
        "Designing modern layouts, prototypes, and components using Figma and design systems. Creating smooth, responsive interfaces with React and Next.js.",
      href: "/uiux",
      image:
        "/beastdriveposterrr.jpg",
    },
    {
      id: "data-analytics",
      title: "Data Analytics Dashboard",
      description:
        "Using Python, SQL, and Power BI to analyze and visualize data. Building interactive dashboards for data-driven insights and decision making.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ],
};

const linksCards = [
  {
    icon: <Github className="size-4 text-blue-300" />,
    title: "GitHub",
    description: "Check out my open source projects",
    date: "github.com/Anil-os",
    href: "https://github.com/Anil-os",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Linkedin className="size-4 text-blue-300" />,
    title: "LinkedIn",
    description: "Connect with me professionally",
    date: "linkedin.com/in/anil-kumar-h-a46b97250",
    href: "https://www.linkedin.com/in/anil-kumar-h-a46b97250",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Mail className="size-4 text-blue-300" />,
    title: "Email",
    description: "Get in touch via email",
    date: "anilkumarh999@gmail.com",
    href: "mailto:anilkumarh999@gmail.com",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
  },
  {
    icon: <Instagram className="size-4 text-blue-300" />,
    title: "Instagram",
    description: "Follow my creative journey",
    date: "instagram.com/zorillaa_",
    href: "https://www.instagram.com/zorillaa_",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] translate-x-36 translate-y-30 hover:translate-y-20",
  },
];

export default function Home() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&family=Antic&display=swap"
      />
      <div className="w-full">
        <section id="home">
          <Component />
        </section>
        <section id="about" className="w-full min-h-screen flex justify-center items-center">
          <StaggerTestimonials />
        </section>
        <section id="projects" className="w-full min-h-screen py-20">
          <Gallery4 {...projectsData} />
        </section>
        <section id="links" className="w-full min-h-screen py-20">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h1 className="text-5xl font-bold mb-4 md:text-6xl lg:text-7xl" style={{ fontFamily: "'Fira Code', monospace", color: "#C3E41D" }}>
                LINKS
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Connect with me across different platforms
              </p>
            </div>

            <div className="flex min-h-[400px] w-full items-center justify-center py-20">
              <div className="w-full max-w-3xl">
                <DisplayCards cards={linksCards} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
