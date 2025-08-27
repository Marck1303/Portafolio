// src/components/FloatingKeywords.jsx
import { useEffect, useState } from "react";

const keywords = [
  "Laravel", "React", "Figma", "Tailwind", "Stripe", "Nequi",
  "Axios", "API", "Backend", "VS Code", "Modular", "Documentación",
  "Spring Boot", "MySQL", "GitHub", "Vercel"
];

export default function FloatingKeywords() {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const generatePositions = () =>
      keywords.map(() => ({
        top: Math.random() * 100 + "vh",
        left: Math.random() * 100 + "vw",
        delay: Math.random() * 10 + "s",
        duration: 20 + Math.random() * 10 + "s"
      }));

    setPositions(generatePositions());
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-10 overflow-hidden pointer-events-none">
      {keywords.map((word, i) => (
        <span
          key={i}
          className="absolute text-2xl text-cyan-400 font-mono opacity-20 animate-float"
          style={{
            top: positions[i]?.top,
            left: positions[i]?.left,
            animationDelay: positions[i]?.delay,
            animationDuration: positions[i]?.duration
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}