import React from "react";
import { StaggerTestimonials } from "@/components/stagger-testimonials";

export default function About() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&family=Antic&display=swap"
      />
      <div className="flex w-full min-h-screen justify-center items-center">
        <StaggerTestimonials />
      </div>
    </>
  );
}
