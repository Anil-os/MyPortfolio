"use client";

import DisplayCards from "@/components/ui/display-cards";
import { Github, Linkedin, Mail, Globe } from "lucide-react";

const linksCards = [
  {
    icon: <Github className="size-4 text-blue-300" />,
    title: "GitHub",
    description: "Check out my open source projects",
    date: "github.com/anilkumar",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Linkedin className="size-4 text-blue-300" />,
    title: "LinkedIn",
    description: "Connect with me professionally",
    date: "linkedin.com/in/anilkumar",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Mail className="size-4 text-blue-300" />,
    title: "Email",
    description: "Get in touch via email",
    date: "anilkumar@email.com",
    iconClassName: "text-blue-500",
    titleClassName: "text-blue-500",
    className:
      "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
  },
];

export default function LinksPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&family=Antic&display=swap"
      />
      <div className="min-h-screen bg-background py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h1 className="text-5xl font-bold mb-4 md:text-6xl lg:text-7xl">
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

          <div className="mt-16 text-center">
            <a
              href="/"
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
