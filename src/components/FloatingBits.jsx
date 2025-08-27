import { useEffect, useState } from "react";

const BIT_COUNT = 40;
const REPULSION_RADIUS = 100;

export default function FloatingBits() {
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });
  const [bits, setBits] = useState([]);


  
  useEffect(() => {
  const fullHeight = document.body.scrollHeight;

  const initialBits = Array.from({ length: BIT_COUNT }).map(() => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * fullHeight,
    floatX: Math.random() * 20 - 10,
    floatY: Math.random() * 20 - 10,
    delay: Math.random() * 5
  }));

  setBits(initialBits);
}, []);


  useEffect(() => {
    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="absolute w-full h-full overflow-hidden z-0 pointer-events-none">
      {bits.map((bit, i) => {
        const dx = bit.x - mouse.x;
        const dy = bit.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let offsetX = bit.floatX;
        let offsetY = bit.floatY;

        if (distance < REPULSION_RADIUS) {
          const force = (REPULSION_RADIUS - distance) / REPULSION_RADIUS;
          offsetX += dx * force * 0.5;
          offsetY += dy * force * 0.5;
        }

        return (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 opacity-30 transition-all duration-300 ease-out"
            style={{
              top: `${bit.y + offsetY}px`,
              left: `${bit.x + offsetX}px`,
              animationDelay: `${bit.delay}s`
            }}
          />
        );
      })}
    </div>
  );
}