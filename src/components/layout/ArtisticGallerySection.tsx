import { motion } from "framer-motion";

export default function ArtisticGallerySection() {
  return (
    <section className="relative py-32 px-6 bg-[#fdfbf7] overflow-hidden">
      {/* Hand-drawn style sketches (Background) */}
      <div className="absolute top-10 left-10 opacity-20 pointer-events-none">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-[#8b4513]">
          {/* Wine Glass Sketch */}
          <path d="M50 40 C50 40 50 100 80 120 C80 120 80 150 80 160 M60 160 L100 160" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 40 L110 40 L100 100 C100 100 80 120 50 100 Z" strokeWidth="2" />
        </svg>
      </div>

      <div className="absolute bottom-10 left-10 opacity-20 pointer-events-none">
        <svg width="300" height="300" viewBox="0 0 300 300" fill="none" stroke="currentColor" className="text-[#8b4513]">
          {/* Floral Sketch */}
          <path d="M150 250 C150 250 140 200 160 150 M160 150 C160 150 180 130 150 100 M150 100 C150 100 120 130 140 150" strokeWidth="1.5" />
          <circle cx="150" cy="100" r="10" />
          <path d="M140 100 C130 80 110 90 120 110 M160 100 C170 80 190 90 180 110" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="absolute top-20 right-10 opacity-20 pointer-events-none">
        <svg width="200" height="400" viewBox="0 0 200 400" fill="none" stroke="currentColor" className="text-[#b22222]">
          {/* Candelabra Sketch */}
          <path d="M100 350 L100 100 M60 150 L140 150 M60 150 L60 100 M140 150 L140 100" strokeWidth="2" strokeLinecap="round" />
          <path d="M100 100 C100 80 110 70 100 50 M60 100 C60 80 70 70 60 50 M140 100 C140 80 150 70 140 50" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          
          {/* Tilted Image 1 */}
          <motion.div 
            initial={{ opacity: 0, rotate: -5, y: 20 }}
            whileInView={{ opacity: 1, rotate: -8, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative z-10 w-full md:w-[400px] aspect-[3/4] bg-white p-4 shadow-2xl border border-border/50"
          >
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800" 
              alt="Wedding Celebration" 
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl z-20">
              <p className="text-3xl font-bold">500+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-70">Events Orchestrated</p>
            </div>
          </motion.div>

          {/* Straight Image 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative z-20 w-full md:w-[450px] aspect-square bg-white p-4 shadow-2xl border border-border/50 md:-ml-20 md:mt-20"
          >
            <img 
              src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800" 
              alt="Live Music Performance" 
              className="w-full h-full object-cover"
            />
            <div className="absolute -top-6 -left-6 bg-foreground text-background p-6 rounded-2xl shadow-xl z-30">
              <p className="text-3xl font-bold">25+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-70">Global Destinations</p>
            </div>
          </motion.div>

        </div>

        {/* Bottom Text/Tagline */}
        <div className="mt-32 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-[#8b4513] font-serif italic text-2xl md:text-3xl tracking-widest"
          >
            [ bringing your dreams to life ]
          </motion.p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.5em] text-muted-foreground/40">
            OUR BRAND IDENTITY — EVENT ZONE
          </p>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
    </section>
  );
}
