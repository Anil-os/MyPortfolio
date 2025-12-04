import React from "react";
import Image from "next/image";

export default function UIUXWorks() {
  const works = [
    {
      id: 1,
      title: "BeastDrive Poster",
      image: "/beastdriveposterrr.jpg",
    },
    {
      id: 2,
      title: "Adventure Poster",
      image: "/ADVENTURE.jpg",
    },
    {
      id: 3,
      title: "BeastDrive Adventure",
      image: "/BEASTDERIVE ADVENTURE.jpg",
    },
    {
      id: 4,
      title: "Pancake Design",
      image: "/PANCAKE.jpg",
    },
  ];

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&family=Antic&display=swap"
      />
      <div className="min-h-screen bg-background py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h1 className="text-5xl font-bold mb-4 md:text-6xl lg:text-7xl">
              UI/UX WORKS
            </h1>
            <p className="text-xl text-muted-foreground">
              A collection of my design projects and creative works
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {works.map((work) => (
              <div
                key={work.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white">
                        {work.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="/#projects"
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              ← Back to Projects
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
