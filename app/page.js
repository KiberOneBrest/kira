'use client';

import Stack from './components/Stack';
import Galaxy from './components/Galaxy';
import ContactForm from "./components/ContactForm";

export default function Home() {
  const images = [
    "https://img.magnific.com/premium-photo/number-67_2227-1440.jpg?semt=ais_hybrid&w=740&q=80",
    "https://i1.sndcdn.com/artworks-Q8rjrOyzGVrFK4il-aRGWJA-t500x500.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX4kB_RJfjE2RUvYqW0oa2CitiBP7VAl_eO80-dJaFYYG8A7iGvULu4XlP&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwHX244-yOeu_RkttSJZDls_6t30kogieGPhGH8AkyYbVc6-c7dlQdrT4&s=10",
  ];

  return (
    <main>
      <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
        
        <Galaxy 
          mouseRepulsion
          mouseInteraction
          density={1}
          glowIntensity={0.3}
          saturation={0}
          hueShift={140}
          twinkleIntensity={0.3}
          rotationSpeed={0.1}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.5}
          speed={5}
        />

        {/* ТЕКСТ */}
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            fontSize: '36px',
            fontWeight: 'bold',
            textAlign: 'center',
            pointerEvents: 'none',
            zIndex: 2
          }}
        >
          ярик лох, он не 67
        </div>

        {/* STACK */}
        <div
          style={{
            position: 'absolute',
            top: '60%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            height: 420,
            zIndex: 2
          }}
        >
          <Stack
            randomRotation={false}
            sensitivity={150}
            sendToBackOnClick={false}
            cards={images.map((src, i) => (
              <img 
                key={i} 
                src={src} 
                alt={`card-${i + 1}`} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  pointerEvents: 'none'
                }} 
              />
            ))}
          />
        </div>

        {/* ФОРМА */}
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '400px',
            zIndex: 2
          }}
        >
          <ContactForm />
        </div>

      </div>
    </main>
  );
}