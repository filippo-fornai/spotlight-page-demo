import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import StudioLights from "./three/StudioLights";
import { Box } from "@react-three/drei";
// 1. Create a dedicated component for the cube so we can animate it

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId;
    const gridSize = 14; // La grandezza dei numerini

    const resizeAndInit = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // 1. Usa un grigio ancora più scuro per lo sfondo (es. tailwind gray-900)
      ctx.fillStyle = "#111827";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${gridSize}px monospace`;
      // 2. Aumenta l'opacità del bianco (da 0.15 a 0.9 o pure "white")
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";

      for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", x, y);
        }
      }
    };

    window.addEventListener("resize", resizeAndInit);
    resizeAndInit();

    // Il "Game Loop" che anima l'effetto
    const draw = () => {
      ctx.font = `${gridSize}px monospace`;

      for (let i = 0; i < 200; i++) {
        const x =
          Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
        const y =
          Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;

        // 3. Usa lo stesso sfondo scuro qui
        ctx.fillStyle = "#111827";
        ctx.fillRect(x, y - gridSize, gridSize, gridSize);

        // 4. Usa lo stesso bianco brillante qui
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.fillText(Math.random() > 0.5 ? "1" : "0", x, y);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeAndInit);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // z-[-1] lo spinge dietro al Canvas 3D
  return <canvas ref={canvasRef} className="absolute inset-0 z-[-1]" />;
};

const RotatingCube = () => {
  const cubeRef = useRef();

  // 2. Rotate a little bit every frame
  useFrame((state, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.5;
      cubeRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Box ref={cubeRef} args={[1, 1, 1]} position={[0, 0, 0]}>
      {/* 3. Removed 'emissive' and added metalness/roughness for light interaction */}
      <meshStandardMaterial color="white" roughness={0.1} metalness={0.8} />
    </Box>
  );
};

const ThreeCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, -5], fov: 50, near: 0.1, far: 1000 }}>
      <StudioLights />
      <RotatingCube />
    </Canvas>
  );
};export default function App() {
  const maskRef = useRef(null);
  
  // 1. Creiamo un riferimento "silenzioso" che parte come 'true'
  const isFirstMove = useRef(true);

  useGSAP(() => {
    // 2. Partiamo con raggio 0 in modo che sia tutto invisibile all'inizio
    gsap.set(maskRef.current, { clipPath: "circle(0px at 50% 50%)" });

    const handleMouseMove = (e) => {
      if (!isFirstMove.current) {
        

        // 4. Tutte le altre volte, animiamo fluidamente
        gsap.to(maskRef.current, {
          clipPath: `circle(200px at ${e.clientX}px ${e.clientY}px)`,
          duration: 0.4,
          ease: "expo.out",
        });
      } else {
        // 3. Se è la prima volta, "teletrasportiamo" il cerchio istantaneamente
        gsap.set(maskRef.current, {
          clipPath: `circle(200px at ${e.clientX}px ${e.clientY}px)`
        });
        isFirstMove.current = false; // Disattiviamo l'interruttore
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  });

  return (
    <div className="relative h-screen w-screen bg-gray-900 overflow-hidden">
      {/* Livello di Sfondo (Il testo) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-gray-700">Delve into the dark</h1>
      </div>

      {/* Livello Maschera (Il 3D). */}
      <div
        ref={maskRef}
        className="fixed inset-0 bg-gray-800 pointer-events-none"
      >
        <MatrixBackground />
        <ThreeCanvas />
      </div>
    </div>
  );
}