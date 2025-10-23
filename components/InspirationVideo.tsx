import * as React from 'react';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollAnimation } from './useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

const InspirationVideo: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (videoContainerRef.current && sectionRef.current) {
      gsap.set(videoContainerRef.current, { scale: 0.8, opacity: 0.6 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 40%",
        onUpdate: (self) => {
          const progress = self.progress;
          let scaleValue = 0.8;
          let opacityValue = 0.6;

          if (progress < 0.2) {
            scaleValue = 0.8 + (progress / 0.2) * 0.2;
            opacityValue = 0.6 + (progress / 0.2) * 0.4;
          } else {
            scaleValue = 1 + (progress - 0.2) * 0.3;
            opacityValue = 1;
          }

          gsap.set(videoContainerRef.current, {
            scale: scaleValue,
            opacity: opacityValue
          });
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-96 md:h-[500px] my-20 overflow-hidden">
      <div ref={videoContainerRef} className="absolute inset-0 overflow-hidden" style={{ transformOrigin: 'center' }}>
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          style={{
            imageRendering: 'high-quality',
            backfaceVisibility: 'hidden'
          }}
          poster="https://images.pexels.com/videos/2518/abstract-blue.jpeg?auto=compress&cs=tinysrgb&w=1920"
        >
          <source src="https://videos.pexels.com/video-files/2518/2518-hd_1920_1080_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/60 z-10 pointer-events-none"></div>

      <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
        <div className="text-center p-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tighter drop-shadow-lg">
            Engineered For <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 via-cyan-400 to-blue-500">Peak Performance</span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default InspirationVideo;
