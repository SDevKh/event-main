import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventZoneLogo from "@/components/common/EventZoneLogo";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "The Golden Gala",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=1000",
    description: "An annual gathering of tech visionaries in a setting of pure gold and glass."
  },
  {
    title: "Amalfi Coast Romance",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000",
    description: "A three-day destination wedding featuring custom-built cliffside platforms."
  },
  {
    title: "Midnight in Paris",
    category: "Private",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000",
    description: "An exclusive birthday celebration in a historic Parisian mansion."
  },
  {
    title: "Aviation Launch",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000",
    description: "Introducing the next generation of private flight in a custom-designed hangar."
  },
  {
    title: "Desert Mirage",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000",
    description: "A luxury oasis built in the heart of the Sahara for a week of celebrations."
  },
  {
    title: "Solstice Soiree",
    category: "Private",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=1000",
    description: "An ethereal garden party celebrating the longest day of the year."
  }
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-20 px-6 border-b border-border">
        <div className="max-w-7xl mx-auto space-y-8">
          <EventZoneLogo variant="small" />
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary/60 mb-6 block">Our Work</span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter leading-tight mb-8">
              Curated <br />
              <span className="italic font-normal">Experiences</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed">
              A selection of our most prestigious orchestrations, from intimate private gatherings to global corporate milestones.
            </p>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project, i) => (
            <div key={i} className="group flex flex-col h-full">
              <div className="aspect-[3/4] overflow-hidden mb-8 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <a
                    href={`https://wa.me/917426809415?text=Hello%20Event%20Zone,%20I'm%20interested%20in%20learning%20more%20about%20the%20${encodeURIComponent(project.title)}%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 backdrop-blur-sm p-4 rounded-full text-black hover:bg-white transition-all transform translate-y-10 group-hover:translate-y-0 duration-500"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className="space-y-4 flex-grow">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40">{project.category}</span>
                  <div className="w-8 h-[1px] bg-border" />
                </div>
                <h3 className="text-3xl font-serif font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Masonry-like CTA */}
      <section className="py-32 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=500" alt="Gallery" className="aspect-square object-cover" />
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=500" alt="Gallery" className="aspect-square object-cover mt-8" />
            </div>
          </div>
          <div className="space-y-8 order-1 md:order-2">
            <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Your Vision, <br />
              Our <span className="italic font-normal">Execution</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every project in our portfolio started with a conversation. We pride ourselves on listening, understanding, and then exceeding every expectation.
            </p>
            <button className="text-xs font-bold uppercase tracking-widest border-b-2 border-primary pb-2 hover:opacity-70 transition-opacity">
              Start Your Project
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
