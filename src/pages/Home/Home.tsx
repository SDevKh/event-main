import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventZoneLogo from "@/components/common/EventZoneLogo";
import { ArrowRight, Search, Plus, Calendar, Camera, MapPin, LayoutGrid } from "lucide-react";
import InteractiveServiceList from "@/components/layout/InteractiveServiceList";
import ArtisticGallerySection from "@/components/layout/ArtisticGallerySection";
import CategoryGridSection from "@/components/layout/CategoryGridSection";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar />

      {/* Hero Section with Vibrant Vibe & Texture */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Grain Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary/30 via-blue-600/20 to-transparent blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3 animate-pulse pointer-events-none" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-400/20 via-purple-600/10 to-transparent blur-[120px] rounded-full -translate-y-1/4 -translate-x-1/4 pointer-events-none" />
        <div className="absolute top-20 left-1/2 w-[1000px] h-[300px] bg-primary/10 blur-[100px] -translate-x-1/2 -rotate-12 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Premier Event Management
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-foreground">
              Creating <br />
              unforgettable <span className="text-primary italic">moments</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
              From luxurious weddings to high-impact corporate galas, EVENT ZONE orchestrates every detail with precision and elegance.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="https://wa.me/917426809415?text=Hello%20Event%20Zone,%20I'm%20interested%20in%20planning%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2"
              >
                Plan Your Event <ArrowRight size={18} />
              </a>
              <a
                href="https://wa.me/917426809415?text=Hello%20Event%20Zone,%20I'd%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-background border border-border px-8 py-4 rounded-full font-bold hover:bg-secondary/50 transition-colors flex items-center gap-2"
              >
                <Search size={18} /> Our Services
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 animate-float rounded-[4rem] overflow-hidden border border-white/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200"
                alt="Luxury Wedding Setup"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-10 right-10 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/30 animate-bounce">
              <Plus size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* Artistic Gallery & Brand Section */}
      <ArtisticGallerySection />

      {/* Grid Section - Updated with Event Content */}
      <section className="py-24 px-6 bg-secondary/5">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Event Service Card */}
            <div className="md:col-span-4 bg-white dark:bg-card border border-border p-10 rounded-[3rem] space-y-8 shadow-xl shadow-foreground/5 hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <Camera size={24} />
              </div>
              <h3 className="text-3xl font-bold leading-tight tracking-tight">
                Bespoke Event <br /> Design
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We specialize in high-end event aesthetics, from floral orchestration to custom spatial lighting that defines the mood of your celebration.
              </p>
              <Link to="/Portfoliopage" className="text-primary font-bold flex items-center gap-2 group">
                See Portfolio <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            {/* Event Image Card - Replaced Person Info */}
            <div className="md:col-span-5 relative group overflow-hidden rounded-[3rem]">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000"
                alt="Grand Ballroom Event"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl">
                <p className="text-sm font-bold uppercase tracking-widest opacity-70 mb-2">Corporate Galas</p>
                <p className="text-2xl font-bold">Unmatched Sophistication</p>
              </div>
            </div>

            {/* Wedding Card */}
            <div className="md:col-span-3 bg-primary text-primary-foreground p-10 rounded-[3rem] flex flex-col justify-between shadow-2xl shadow-primary/20 overflow-hidden relative group">
              <div className="relative z-10 space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] font-bold opacity-60">Signature Weddings</p>
                <p className="text-5xl font-bold tracking-tighter leading-none">Luxury <br /> Weddings</p>
              </div>
              <div className="relative z-10 mt-12">
                <p className="text-sm font-medium opacity-80 mb-6">Turning your dream day into a timeless reality with meticulous planning.</p>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-primary bg-secondary/50 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Client" />
                    </div>
                  ))}
                </div>
              </div>
              {/* Background Glow */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-1000" />
            </div>
          </div>

          {/* More Event Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-[400px] rounded-[3rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1000"
                alt="Outdoor Wedding"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-end p-12">
                <div className="text-white space-y-4">
                  <h4 className="text-3xl font-bold">Destination Weddings</h4>
                  <p className="text-white/70 max-w-sm">From Amalfi Coast cliffs to private islands in the Maldives.</p>
                </div>
              </div>
            </div>
            <div className="bg-secondary/20 p-12 rounded-[3rem] flex flex-col justify-center space-y-8 border border-border">
              <h4 className="text-4xl font-bold tracking-tighter">Everything Managed. <br /> Perfectly.</h4>
              <ul className="grid grid-cols-1 gap-4">
                {[
                  "Complete Venue Sourcing",
                  "Catering & Menu Orchestration",
                  "Floral & Lighting Design",
                  "Vendor & Logistics Management",
                  "On-site Event Direction"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-muted-foreground">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Plus size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/917426809415?text=Hello%20Event%20Zone,%20I'd%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-foreground text-background self-start px-10 py-4 rounded-full font-bold hover:opacity-90 transition-all inline-block"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Services Section */}
      <InteractiveServiceList />

      {/* Category Grid Section */}
      <CategoryGridSection />

      {/* Final CTA */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-8xl font-bold mb-12 tracking-tighter">
            Your vision, <br />
            Our <span className="text-primary italic">reality</span>
          </h2>
          <p className="text-muted-foreground text-xl mb-12 max-w-xl mx-auto leading-relaxed">
            Let's discuss how we can bring your next exceptional vision to life with EVENT ZONE.
          </p>
          <a
            href="https://wa.me/917426809415?text=Hello%20Event%20Zone,%20I'd%20like%20to%20request%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-16 py-6 rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-primary/30 inline-block"
          >
            Request a Consultation
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
