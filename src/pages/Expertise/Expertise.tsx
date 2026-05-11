import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventZoneLogo from "@/components/common/EventZoneLogo";
import { CheckCircle2, Award, Zap, Heart } from "lucide-react";

const services = [
  {
    icon: <Zap className="text-primary" size={32} />,
    title: "Strategic Planning",
    desc: "Comprehensive event strategy and timeline management from initial concept to post-event analysis."
  },
  {
    icon: <Award className="text-primary" size={32} />,
    title: "Venue Curation",
    desc: "Exclusive access to the world's most prestigious and unique venues, from historic castles to private islands."
  },
  {
    icon: <Heart className="text-primary" size={32} />,
    title: "Design & Atmosphere",
    desc: "Bespoke spatial design, lighting orchestration, and sensory elements that create an immersive experience."
  },
  {
    icon: <CheckCircle2 className="text-primary" size={32} />,
    title: "Vendor Management",
    desc: "Coordination of elite vendors, including Michelin-starred caterers, world-class entertainers, and floral artists."
  }
];

export default function Expertise() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
            <div className="space-y-8">
              <EventZoneLogo variant="small" />
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary/60 mb-6 block">Our Expertise</span>
                <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter leading-tight mb-8">
                  Mastery of <br />
                  the <span className="italic font-normal">Craft</span>
                </h1>
                <p className="text-muted-foreground text-xl max-w-xl leading-relaxed">
                  With decades of collective experience, we have refined the process of event management into an exact science and a beautiful art.
                </p>
              </div>
            </div>
            <div className="bg-secondary/30 p-12 border border-border">
               <p className="text-sm font-medium leading-relaxed italic">
                 "Luxury is not about excess. It's about the precision of every single element working in perfect harmony."
               </p>
               <p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-primary">— Founder's Note</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-secondary/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <div key={i} className="bg-background p-12 border border-border hover:shadow-2xl transition-all duration-500 group">
              <div className="mb-8 transform group-hover:scale-110 transition-transform duration-500">{service.icon}</div>
              <h3 className="text-3xl font-serif font-bold mb-6">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute top-0 right-0 text-[15rem] font-serif font-bold text-secondary opacity-20 pointer-events-none translate-x-1/4 -translate-y-1/4">
            PROCESS
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-20">The Journey</h2>
            
            <div className="space-y-24">
              {[
                { step: "01", title: "Conceptualization", desc: "We begin with your vision. Through deep listening and creative brainstorming, we develop a unique event narrative." },
                { step: "02", title: "Curation & Design", desc: "Every vendor, venue, and design element is carefully selected to align with the core concept and quality standards." },
                { step: "03", title: "Orchestration", desc: "The execution phase. We manage the complex logistics and vendor movements with invisible precision." },
                { step: "04", title: "Refinement", desc: "The final polish. We ensure every detail is perfect before the first guest arrives." }
              ].map((p, i) => (
                <div key={i} className="flex flex-col md:row items-start gap-12 border-l border-primary/20 pl-12 relative">
                  <div className="absolute top-0 left-0 -translate-x-1/2 w-4 h-4 bg-primary rounded-full shadow-lg" />
                  <span className="text-5xl font-serif italic text-primary/30">{p.step}</span>
                  <div className="max-w-2xl">
                    <h3 className="text-3xl font-serif font-bold mb-6">{p.title}</h3>
                    <p className="text-muted-foreground text-lg">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
