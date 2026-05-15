import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventZoneLogo from "@/components/common/EventZoneLogo";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
   return (
      <div className="min-h-screen bg-background">
         <Navbar />

         {/* Header */}
         <section className="pt-40 pb-20 px-6">
            <div className="max-w-7xl mx-auto text-center space-y-8">
               <EventZoneLogo variant="small" className="justify-center" />
               <div>
                  <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary/60 mb-6 block">Get in Touch</span>
                  <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter leading-tight mb-8">
                     Let's Start a <br />
                     <span className="italic font-normal">Conversation</span>
                  </h1>
                  <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
                     Whether you have a fully formed vision or just the seed of an idea, we're here to help you bring it to life.
                  </p>
               </div>
            </div>
         </section>

         {/* Contact Form & Info */}
         <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
               {/* Info Side */}
               <div className="space-y-12">
                  <div className="space-y-8">
                     <h2 className="text-3xl font-serif font-bold">Contact Details</h2>
                     <div className="space-y-6">
                        <div className="flex items-start gap-6">
                           <div className="bg-secondary/50 p-4 border border-border">
                              <Mail size={24} className="text-primary" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60 mb-1">Email Us</p>
                              <p className="text-xl font-serif">eventzone3@gmail.com</p>
                           </div>
                        </div>
                        <div className="flex items-start gap-6">
                           <div className="bg-secondary/50 p-4 border border-border">
                              <Phone size={24} className="text-primary" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60 mb-1">Call Us</p>
                              <div className="flex flex-col gap-1">
                                 <a href="tel:+919358056516" className="text-xl font-serif hover:text-primary transition-colors">+91 9358056516</a>
                                 <a href="tel:+917737229298" className="text-xl font-serif hover:text-primary transition-colors">+91 7737229298</a>
                                 <a
                                    href="https://wa.me/917426809415"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-primary mt-1 flex items-center gap-1 hover:underline"
                                 >
                                    Chat on WhatsApp
                                 </a>
                              </div>
                           </div>
                        </div>
                        <div className="flex items-start gap-6">
                           <div className="bg-secondary/50 p-4 border border-border">
                              <MapPin size={24} className="text-primary" />
                           </div>
                           <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60 mb-1">Our Studio</p>
                              <p className="text-xl font-serif">Opp. Keshpura Govt. School, Keshpura, Jaipur, Rajasthan</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-primary/5 p-12 border border-primary/10 space-y-6">
                     <h3 className="text-xl font-serif font-bold">Our Services</h3>
                     <p className="text-sm text-muted-foreground leading-relaxed">
                        EVENT ZONE specializes in Wedding Planning, Destination Weddings, Corporate Events, and Naming Ceremonies. Led by Krishna Sharma, Harish Sharma, and Fansuir Sharma, we bring your vision to life with meticulous planning and execution.
                     </p>
                  </div>
               </div>

               {/* Form Side */}
               <div className="bg-secondary/20 p-8 md:p-12 border border-border shadow-xl">
                  <form className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Full Name</label>
                           <input type="text" className="w-full bg-background border border-border px-6 py-4 focus:outline-none focus:border-primary transition-colors font-sans" placeholder="Harshit Sharma" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Email Address</label>
                           <input type="email" className="w-full bg-background border border-border px-6 py-4 focus:outline-none focus:border-primary transition-colors font-sans" placeholder="example@" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Event Type</label>
                        <select className="w-full bg-background border border-border px-6 py-4 focus:outline-none focus:border-primary transition-colors font-sans appearance-none">
                           <option>Corporate Gala</option>
                           <option>Luxury Wedding</option>
                           <option>Private Experience</option>
                           <option>Other</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Your Message</label>
                        <textarea rows={5} className="w-full bg-background border border-border px-6 py-4 focus:outline-none focus:border-primary transition-colors font-sans resize-none" placeholder="Tell us about your vision..."></textarea>
                     </div>
                     <button className="w-full bg-primary text-primary-foreground py-6 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                        Send Message <Send size={16} />
                     </button>
                  </form>
               </div>
            </div>
         </section>

         <Footer />
      </div>
   );
}
