import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, Share2, Calendar, User, Tag } from "lucide-react";

export default function SinglePostTemplate() {
  const { post_id } = useParams();

  // Mock data - in a real app, you'd fetch this based on post_id
  const post = {
    title: "The Future of Luxury Event Design",
    date: "May 15, 2026",
    author: "Elena Vance",
    category: "Insights",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>In the world of high-end events, the definition of luxury is shifting. It's no longer just about the most expensive florals or the rarest champagne. Today, luxury is about <strong>personalization, exclusivity, and emotional resonance</strong>.</p>
      
      <h3>The Rise of Immersive Storytelling</h3>
      <p>Modern guests are looking for more than a seat at a table. They want to be part of a narrative. This means every touchpoint, from the digital invitation to the scent in the foyer, must contribute to a cohesive story.</p>
      
      <blockquote>
        "Luxury is the ease of a t-shirt in a very expensive dress." — Karl Lagerfeld. In events, luxury is the seamless execution of a very complex plan.
      </blockquote>
      
      <h3>Sustainable Sophistication</h3>
      <p>Environmental consciousness is becoming a hallmark of true quality. Discerning clients are opting for locally sourced menus, zero-waste floral designs, and digital-first experiences that minimize footprint without compromising on style.</p>
      
      <p>As we look forward to the 2027 season, we see a return to intimacy. Large-scale galas are being replaced by high-touch, smaller gatherings where every guest feels like the guest of honor.</p>
    `
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Article Header */}
      <article className="pt-40 pb-32">
        <div className="max-w-4xl mx-auto px-6">
           <Link to="/PortfolioPage" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary/60 hover:text-primary transition-colors mb-12">
              <ArrowLeft size={16} /> Back to Portfolio
           </Link>
           
           <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">
                 <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                 <span className="w-4 h-[1px] bg-border" />
                 <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                 <span className="w-4 h-[1px] bg-border" />
                 <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
              </div>
              <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tighter leading-tight">
                 {post.title}
              </h1>
           </div>

           <div className="aspect-video overflow-hidden mb-16 shadow-2xl">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
           </div>

           <div className="flex flex-col md:row gap-16">
              {/* Main Content */}
              <div className="flex-grow prose prose-stone lg:prose-xl dark:prose-invert font-serif leading-relaxed text-muted-foreground prose-headings:text-foreground prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:p-8 prose-blockquote:not-italic prose-strong:text-foreground" 
                   dangerouslySetInnerHTML={{ __html: post.content }} />

              {/* Sidebar */}
              <div className="w-full md:w-64 flex-shrink-0 space-y-12">
                 <div className="space-y-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest border-b border-border pb-4">Share</h4>
                    <div className="flex gap-4">
                       <button className="bg-secondary/50 p-3 hover:bg-primary hover:text-primary-foreground transition-all"><Share2 size={18} /></button>
                       <button className="bg-secondary/50 p-3 hover:bg-primary hover:text-primary-foreground transition-all font-bold">IN</button>
                       <button className="bg-secondary/50 p-3 hover:bg-primary hover:text-primary-foreground transition-all font-bold">TW</button>
                    </div>
                 </div>

                 <div className="bg-primary/5 p-8 border border-primary/10">
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Need a consultation?</h4>
                    <p className="text-sm text-muted-foreground mb-8">Discuss your vision with our senior event designers.</p>
                    <Link to="/ContactPage" className="text-xs font-bold uppercase tracking-widest border-b border-primary pb-1">Enquire Now</Link>
                 </div>
              </div>
           </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
