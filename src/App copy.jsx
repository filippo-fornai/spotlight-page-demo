import { useEffect, useState } from "react";

export default function App() {
  // Inizializza la posizione al centro perfetto dello schermo
  const [pos, setPos] = useState({ 
    x: window.innerWidth / 2, 
    y: window.innerHeight / 2 
  });

  useEffect(() => {
    // La funzione che aggiorna lo stato
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    // Aggiungi l'evento
    window.addEventListener("mousemove", handleMouseMove);
    
    // Il Cleanup corretto
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []); // L'array vuoto significa "esegui solo all'avvio"

  return (
    <div 
      // 'fixed' gli permette di muoversi ovunque. 'pointer-events-none' evita che il cerchio blocchi i click del mouse.
      className="fixed rounded-[50%] h-40 w-40 bg-yellow-300 pointer-events-none"
      style={{ 
        left: pos.x + 'px', 
        top: pos.y + 'px',
        transform: 'translate(-50%, -50%)' // Centra il cerchio sulle coordinate
      }} 
    />
  );
}