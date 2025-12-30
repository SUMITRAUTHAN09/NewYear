'use client';

import ThreeBackground from '@/components/ThreeBackground';
import { useEffect, useState } from 'react';

export default function NewYearCelebration() {
  const [countdown, setCountdown] = useState<number>(3);
  const [showNewYear, setShowNewYear] = useState<boolean>(false);
  const [showWishes, setShowWishes] = useState<boolean>(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !showNewYear) {
      setShowNewYear(true);
      setTimeout(() => setShowWishes(true), 500);
    }
  }, [countdown, showNewYear]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-black">
      {/* Three.js Background Component */}
      <ThreeBackground showNewYear={showNewYear} />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center px-4">
          {/* Year Display with moving 5 and sliding 6 */}
          <div className="flex items-center justify-center gap-4 mb-8" style={{
            textShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(147,51,234,0.5)',
            transform: 'perspective(1000px)'
          }}>
            <div className={`text-9xl font-bold text-white transition-all duration-500 ${showNewYear ? 'scale-110' : ''}`}
                 style={{transform: 'rotateY(-10deg)'}}>
              202
            </div>
            <div className="relative w-32 h-40 overflow-visible">
              {/* Number 5 - moves upward */}
              <div 
                className={`text-9xl font-bold text-white absolute left-0 transition-all duration-1000 ease-in-out`}
                style={{
                  transform: showNewYear 
                    ? 'translateY(-200px) translateZ(-100px) rotateX(20deg) scale(0.5)' 
                    : 'translateY(0) translateZ(0) rotateX(0deg) scale(1)',
                  opacity: showNewYear ? 0 : 1,
                  textShadow: '0 0 30px rgba(255,255,255,0.8)'
                }}
              >
                5
              </div>
              
              {/* Number 6 - slides in from bottom */}
              <div 
                className={`text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 absolute left-0 transition-all duration-1000 ease-out`}
                style={{
                  transform: showNewYear 
                    ? 'translateY(0) translateZ(50px) rotateX(0deg) scale(1.25)' 
                    : 'translateY(200px) translateZ(-100px) rotateX(-20deg) scale(0.5)',
                  opacity: showNewYear ? 1 : 0,
                  textShadow: '0 0 40px rgba(234,179,8,0.8), 0 0 60px rgba(236,72,153,0.6)',
                  transformOrigin: 'center center'
                }}
              >
                6
              </div>
            </div>
          </div>

          {/* Countdown Display */}
          {!showNewYear && countdown > 0 && (
            <div className="text-8xl font-bold text-yellow-300 animate-bounce mb-8"
                 style={{
                   textShadow: '0 0 30px rgba(253,224,71,1), 0 0 60px rgba(253,224,71,0.5)',
                   transform: 'translateZ(100px)',
                   animation: 'bounce 0.5s ease-in-out'
                 }}>
              {countdown}
            </div>
          )}

          {/* Celebration Effects */}
          {showNewYear && (
            <div className="space-y-6">
              <h1 className={`text-6xl md:text-7xl font-bold text-white transition-all duration-1000 ${
                showWishes ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                textShadow: '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(236,72,153,0.6), 0 0 60px rgba(168,85,247,0.4)',
                transform: 'perspective(500px) rotateX(10deg)'
              }}>
                Happy New Year!
              </h1>
            </div>
          )}

          {/* Wishes with 3D transforms */}
          {showWishes && (
            <div className="mt-12 space-y-6 max-w-2xl mx-auto">
              <p className="text-2xl text-pink-200 opacity-0" 
                 style={{
                   animation: 'fadeIn 1s ease-in 0.5s forwards',
                   textShadow: '0 0 15px rgba(251,207,232,0.5)',
                   transform: 'perspective(800px) rotateX(5deg)'
                 }}>
                May this year bring you endless joy and success
              </p>
              <p className="text-2xl text-purple-200 opacity-0" 
                 style={{
                   animation: 'fadeIn 1s ease-in 1s forwards',
                   textShadow: '0 0 15px rgba(233,213,255,0.5)',
                   transform: 'perspective(800px) rotateX(5deg)'
                 }}>
                May all your dreams come true in 2026
              </p>
              <p className="text-2xl text-yellow-200 opacity-0" 
                 style={{
                   animation: 'fadeIn 1s ease-in 1.5s forwards',
                   textShadow: '0 0 15px rgba(254,240,138,0.5)',
                   transform: 'perspective(800px) rotateX(5deg)'
                 }}>
                Wishing you health, happiness, and prosperity
              </p>
              <p className="text-3xl text-white font-semibold opacity-0 mt-8" 
                 style={{
                   animation: 'fadeIn 1s ease-in 2s forwards',
                   textShadow: '0 0 20px rgba(255,255,255,0.8)',
                   transform: 'perspective(800px) rotateX(5deg)'
                 }}>
                Cheers to new beginnings! 🎉✨🎊
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: perspective(800px) rotateX(15deg) translateY(40px);
          }
          to {
            opacity: 1;
            transform: perspective(800px) rotateX(5deg) translateY(0);
          }
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateZ(100px) scale(1);
          }
          50% {
            transform: translateZ(100px) scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}