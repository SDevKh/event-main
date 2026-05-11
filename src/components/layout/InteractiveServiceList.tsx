import { useState, useRef, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const services = [
  {
    id: "01",
    title: "EVENT ORCHESTRATION",
    description: "End-to-end management for seamless, high-stakes celebrations.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "02",
    title: "LUXURY DESIGN",
    description: "Bespoke aesthetics tailored to your unique brand and vision.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "03",
    title: "DESTINATION WEDDINGS",
    description: "Global logistics for breathtaking ceremonies anywhere in the world.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "04",
    title: "CORPORATE EXPERIENCES",
    description: "High-impact galas and launches that drive authority and engagement.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
  },
];

export default function InteractiveServiceList() {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-6 bg-[#0a0a0a] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none uppercase">
            Everything your <span className="text-primary">event</span> needs <br />
            structured into <span className="text-blue-400">one experience</span> <br />
            built to <span className="text-white/50 italic font-serif">wow</span>
          </h2>
        </div>

        <div className="relative border-t border-white/10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative border-b border-white/10 py-12 cursor-none flex flex-col md:flex-row md:items-center justify-between gap-8 transition-colors hover:bg-white/[0.02]"
              onMouseEnter={() => setActiveItem(index)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <div className="flex items-center gap-8 md:gap-16">
                <span className="text-xl md:text-2xl font-bold text-white/30 group-hover:text-primary transition-colors">
                  {service.id}
                </span>
                <h3 className="text-3xl md:text-6xl font-bold tracking-tighter group-hover:translate-x-4 transition-transform duration-500">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-white/40 max-w-sm text-sm md:text-base md:text-right group-hover:text-white/80 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Hover Image Follower */}
        <motion.div
          className="fixed pointer-events-none z-50 overflow-hidden rounded-2xl border border-white/20 shadow-2xl"
          style={{
            width: 400,
            height: 250,
            left: springX,
            top: springY,
            x: "-50%",
            y: "-50%",
            scale: activeItem !== null ? 1 : 0,
            opacity: activeItem !== null ? 1 : 0,
          }}
          transition={{ duration: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.img
              key={service.id}
              src={service.image}
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: activeItem === index ? 1 : 0,
                scale: activeItem === index ? 1 : 1.1 
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
    </section>
  );
}
