import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect } from "react";
// 1. Importa createRoot da react-dom
import { createRoot } from "react-dom/client"; 
import StudioLights from "./three/StudioLights";
import { Mesh } from "three";

// 2. Rinomina il componente con la lettera Maiuscola (regola di React)
const ThreeCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, -1], fov: 50, near: 0.1, far: 1000 }}>
      <StudioLights></StudioLights>
      
    </Canvas>
  );
};

export default function App() {
  useEffect(() => {
    const maskDiv = document.createElement("div");
    maskDiv.className = "fixed inset-0 bg-yellow-300 flex items-center justify-center pointer-events-none";
    
    // Aggiungi prima il div al body
    document.body.appendChild(maskDiv);

    // 3. Usa createRoot per "montare" il componente React nel div dinamico
    const root = createRoot(maskDiv);
    root.render(<ThreeCanvas />);

    gsap.set(maskDiv, { clipPath: "circle(0px at 50% 50%)" });

    const handleMouseMove = (e) => {
      gsap.to(maskDiv, { 
        clipPath: `circle(100px at ${e.clientX}px ${e.clientY}px)`,
        duration: 0.2,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      
      // 4. Fondamentale: "smonta" l'albero di React prima di distruggere il div
      root.unmount(); 
      if (document.body.contains(maskDiv)) {
        document.body.removeChild(maskDiv);
      }
    };
  }, []); 

  return (
    <div className="h-screen w-screen bg-gray-900 flex items-center justify-center overflow-hidden">
      <h1 className="text-6xl font-bold text-gray-700">Esplora il buio</h1>
    </div>
  );
}