import { motion } from 'motion/react';
import { Hammer, Ruler, PenTool, Trees, Mail, Phone, MapPin, Instagram, Facebook, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';

// --- DATA ---
const SERVICES = [
  {
    title: "Custom Furniture",
    description: "Handcrafted tables, chairs, and shelving designed to fit your unique space and style.",
    icon: Hammer,
    image: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Kitchen Cabinetry",
    description: "Precision-engineered cabinets that maximize storage while elevating your kitchen's aesthetic.",
    icon: Ruler,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Restoration",
    description: "Bringing life back to heirloom pieces through careful repair and expertly applied finishes.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e3bca?q=80&w=600&auto=format&fit=crop"
  }
];

const PROJECTS = [
  {
    title: "Live Edge Walnut Table",
    category: "Dining Room",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "White Oak Floating Shelves",
    category: "Living Space",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Custom Birch Vanity",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop"
  }
];

// --- COMPONENTS ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-warm-bg/80 backdrop-blur-md border-b border-border/50">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center font-serif">
      <div className="flex items-baseline space-x-2">
        <div className="text-3xl font-bold tracking-tighter text-accent">Ka.</div>
        <div className="text-[10px] uppercase tracking-widest text-wood-light font-sans font-bold">Master Carpentry</div>
      </div>
      <div className="hidden md:flex space-x-10 text-sm uppercase tracking-widest font-sans font-medium text-wood-light">
        <a href="#services" className="hover:text-accent transition-colors flex items-center space-x-2 group">
          <span className="w-1.5 h-1.5 rounded-full bg-cta opacity-0 group-hover:opacity-100 transition-opacity" />
          <span>Services</span>
        </a>
        <a href="#work" className="hover:text-accent transition-colors">Our Work</a>
        <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
      </div>
    </div>
  </nav>
);

export default function App() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <div className="min-h-screen selection:bg-moss selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 text-highlight font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              <Trees size={16} />
              <span>Artisanal Excellence</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-ink leading-[0.9] mb-8">
              Hand-hewn <br />
              <span className="italic font-normal text-highlight font-serif">Modern Living.</span>
            </h1>
            <p className="text-xl text-wood-light font-sans max-w-md leading-relaxed mb-10">
              We create bespoke woodwork pieces that define spaces. From the first sketch to the final polish, precision is our standard.
            </p>
            <div className="flex space-x-4">
              <a href="#work" className="bg-accent px-8 py-4 rounded-xl text-warm-bg font-medium hover:bg-ink transition-all duration-300 shadow-sm">
                View Portfolio
              </a>
              <a href="#contact" className="px-8 py-4 rounded-xl border border-border text-accent font-medium hover:bg-card transition-all">
                Start a Project
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden natural-shadow border border-border">
              <img 
                src="https://images.unsplash.com/photo-1544253303-34e8979148bc?q=80&w=800&auto=format&fit=crop" 
                alt="Carpenter working" 
                className="w-full h-full object-cover grayscale-[30%] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 wood-texture-overlay pointer-events-none" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-border p-5 rounded-2xl shadow-sm border border-white/50 max-w-[200px]">
              <div className="text-xs uppercase tracking-widest text-wood-light font-bold mb-1">Status</div>
              <div className="text-sm font-medium text-accent">Available for Projects</div>
              <div className="text-[10px] text-wood-light mt-1 uppercase tracking-tighter">Next slot: Oct 12th</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-card border-y border-border/30">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl font-bold text-ink mb-4">The Wood Library</h2>
          <p className="text-wood-light max-w-xl mx-auto">Selected materials and specific craftsmanship for pieces that last generations.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-warm-bg border border-border/50 hover:shadow-sm transition-all duration-500"
            >
              <div className="w-14 h-14 bg-card rounded-2xl flex items-center justify-center text-cta mb-6 group-hover:scale-110 transition-transform natural-border">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-accent mb-3">{service.title}</h3>
              <p className="text-wood-light text-sm leading-relaxed mb-6">{service.description}</p>
              <img src={service.image} alt={service.title} className="w-full h-40 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="work" className="py-24 bg-warm-bg">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-5xl font-bold text-ink mb-4 leading-tight">Hand-built for <br /><span className="italic font-normal text-highlight font-serif">Modern Spaces.</span></h2>
            <p className="text-wood-light">A curated exploration of our finest recent works.</p>
          </div>
          <div className="flex flex-wrap gap-2 pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300 border ${
                  activeFilter === category 
                    ? 'bg-accent text-warm-bg border-accent shadow-sm' 
                    : 'bg-transparent text-wood-light/60 border-border/50 hover:border-accent/40 hover:text-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div 
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[500px] overflow-hidden rounded-[2.5rem] natural-border bg-card"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/20 to-transparent opacity-40 group-hover:opacity-70 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-full p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="bg-accent/80 text-warm-bg px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-3 inline-block">{project.category}</span>
                <h4 className="text-white text-3xl font-serif font-bold mb-4">{project.title}</h4>
                <button className="flex items-center text-white text-sm font-medium group/btn">
                  View Detail <ChevronRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact / Form Section */}
      <section id="contact" className="py-24 bg-accent text-warm-bg overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full wood-texture-overlay pointer-events-none opacity-10" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 relative z-10">
          <div>
            <h2 className="text-5xl font-bold mb-8">Ready to start <br /><span className="italic font-normal text-highlight font-serif text-6xl">Your Project.</span></h2>
            <p className="text-wood-light text-lg mb-12 max-w-md">Whether it's a minor repair or a complete custom build, we handle every request with professional care.</p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-cta shrink-0 natural-border">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-wood-light font-bold mb-1">Workshop</div>
                  <div className="text-warm-bg/80 text-sm">Kyoto & Vancouver</div>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-cta shrink-0 natural-border">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-wood-light font-bold mb-1">Email</div>
                  <div className="text-warm-bg/80 text-sm italic">hello@ka-master.com</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-10 rounded-[2rem] text-accent shadow-sm border border-border">
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-highlight/10 rounded-full flex items-center justify-center text-highlight mb-6">
                  <Trees size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-accent">Inquiry Sent</h3>
                <p className="text-wood-light max-w-xs text-sm">We will review your request and get back to you within 48 hours. Thank you.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-cta font-bold text-xs uppercase tracking-widest hover:underline"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-wood-light mb-2">FullName</label>
                    <input required type="text" className="w-full bg-warm-bg rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent/10 border border-border text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-wood-light mb-2">Email</label>
                    <input required type="email" className="w-full bg-warm-bg rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent/10 border border-border text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-wood-light mb-2">Project Type</label>
                  <select className="w-full bg-warm-bg rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent/10 border border-border appearance-none text-sm font-medium">
                    <option>Custom Orders</option>
                    <option>Built-ins & Shelving</option>
                    <option>Restoration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-wood-light mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-warm-bg rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent/10 border border-border resize-none text-sm"></textarea>
                </div>
                <button 
                  disabled={formState === 'submitting'}
                  className="w-full bg-accent text-warm-bg py-5 rounded-xl font-bold uppercase tracking-widest hover:bg-ink transition-all disabled:opacity-50 flex items-center justify-center text-xs"
                >
                  {formState === 'submitting' ? (
                    <div className="w-6 h-6 border-2 border-warm-bg/30 border-t-warm-bg rounded-full animate-spin" />
                  ) : "Request Consultation"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-serif font-bold text-accent tracking-tighter">Ka.</div>
            <div className="text-[8px] uppercase tracking-widest text-wood-light font-sans font-bold">Est 2014</div>
          </div>
          <div className="text-xs text-wood-light flex space-x-8 uppercase tracking-widest font-bold italic">
            <p>Sustainable Forestry</p>
            <p>Traditional Joinery</p>
            <p>Lifetime Guarantee</p>
          </div>
          <div className="flex space-x-6 text-wood-light">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent cursor-pointer transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent cursor-pointer transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 text-center text-[10px] text-wood-light/40 font-mono tracking-[0.3em] uppercase">
          © 2026 KA. MASTER CARPENTRY ARTISANAL WOODWORKING.
        </div>
      </footer>
    </div>
  );
}
