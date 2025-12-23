"use client";

import { useEffect, useState } from "react";

const images = [
  "/images/bg/bgimage1.png",
  "/images/bg/bgimage2.png",
  "/images/bg/bgimage3.png",
];

export default function BackgroundCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="bg-overlay image-wrap"
      style={{
        backgroundImage: `url(${images[index]})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.8s ease-in-out",
        width: "100%",
        height: "100vh",
      }}
    ></div>
  );
}
