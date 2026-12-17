import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export function SocialProofSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;

    const checkTime = () => {
      const { currentTime, duration } = video;
      if (duration) {
        // Fade in first 0.5s
        if (currentTime < 0.5) {
          setOpacity(currentTime / 0.5);
        } 
        // Fade out last 0.5s
        else if (currentTime > duration - 0.5) {
          setOpacity((duration - currentTime) / 0.5);
        } 
        else {
          setOpacity(1);
        }
      }
      rafId = requestAnimationFrame(checkTime);
    };

    const handleEnded = () => {
      setOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play();
        }
      }, 100);
    };

    video.addEventListener("ended", handleEnded);
    rafId = requestAnimationFrame(checkTime);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-20"
        style={{ opacity: opacity * 0.2 }}
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260308_114720_3dabeb9e-2c39-4907-b747-bc3544e2d5b7.mp4" type="video/mp4" />
      </video>

      {/* Immersive Video Overlay */}
      <div className="bg-video-overlay pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center pt-16 pb-24 px-4 gap-20">
        <div className="h-40" /> {/* Spacer for video visibility */}

        {/* Product Detail Image Section */}
        <div className="w-full max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full aspect-[21/9] rounded-[40px] overflow-hidden group shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* High-end Product Image (Placeholder for the generated asset) */}
            <img 
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=2065&auto=format&fit=crop" 
              alt="PRIMASONA Master Node Detail" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Glass Overlay with Specs */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
              <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                <div className="space-y-2">
                  <span className="text-primary text-[10px] tracking-[0.4em] uppercase font-bold">Detail 04</span>
                  <h3 className="text-3xl font-thin tracking-wide">The Acoustic Shield</h3>
                  <p className="text-white/40 text-sm max-w-sm font-extralight">
                    A multi-layered interference-reducing chassis designed to protect your signal from the noise of the modern world.
                  </p>
                </div>
                
                <div className="flex gap-px bg-white/10 p-px rounded-full backdrop-blur-xl">
                  <div className="bg-black/60 px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-white/80">
                    Proprietary Finish
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing Edge */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
