import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import EventZoneLogo from "@/components/common/EventZoneLogo";

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-32 pb-12 px-6 overflow-hidden relative">
      {/* Footer Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-zinc-900 to-[#0a0a0a] text-white p-12 md:p-20 rounded-[4rem] relative overflow-hidden mb-12 border border-white/10 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/40 blur-[100px] -translate-y-1/2 translate-x-1/2 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/30 blur-[80px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <EventZoneLogo variant="small" className="text-white brightness-200" />
              <p className="text-white/60 text-sm leading-relaxed">
                Empowering the next generation of event managers with futuristic digital solutions and seamless orchestration.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-8">Platform</h3>
              <ul className="space-y-4 text-sm font-bold text-white/80">
                <li><Link to="/" className="hover:text-primary transition-colors">Solutions</Link></li>
                <li><Link to="/PortfolioPage" className="hover:text-primary transition-colors">Case Studies</Link></li>
                <li><Link to="/ExpertisePage" className="hover:text-primary transition-colors">Technology</Link></li>
                <li><Link to="/ContactPage" className="hover:text-primary transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-8">Support</h3>
              <ul className="space-y-4 text-sm font-bold text-white/80">
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Status</a></li>
              </ul>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Contact</h3>
                <p className="text-lg font-bold text-white">eventzone3@gmail.com</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Location</h3>
                <p className="text-lg font-bold text-white/90">L.opp. Keshpura Govt. School, Keshopura, Jaipur</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center px-12 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50">
          <p>&copy; {new Date().getFullYear()} EVENT ZONE. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
