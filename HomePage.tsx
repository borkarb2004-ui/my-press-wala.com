// HPI 1.7-V
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Footer from '@/components/ui/Footer';
import { Image } from '@/components/ui/image';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Shield, Sparkles, Star } from 'lucide-react';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

// --- Canonical Data Sources ---
// Preserving original data structures and content while enhancing for display
const FEATURES = [
  {
    id: 1,
    title: "Expert Care",
    description: "Professional pressing techniques that preserve fabric quality and extend garment life.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Fast Service",
    description: "Quick turnaround times without compromising on quality. Same-day service available.",
    icon: Clock,
  },
  {
    id: 3,
    title: "Trusted Quality",
    description: "Consistent, reliable results that keep your wardrobe looking its absolute best.",
    icon: Shield,
  }
];

const SERVICES = [
  {
    id: 'shirt',
    title: "Shirt Pressing",
    description: "Crisp, professional finish for all your formal and casual shirts. We ensure collars and cuffs are perfect.",
    image: "https://static.wixstatic.com/media/bbbe8f_72695941da004e2cb276d990252f3f85~mv2.png?originWidth=768&originHeight=960",
    link: "/services"
  },
  {
    id: 'trouser',
    title: "Trouser Pressing",
    description: "Sharp creases and wrinkle-free finish for all types of trousers, from denim to dress slacks.",
    image: "https://static.wixstatic.com/media/bbbe8f_0a65d2047cdd4daf9207b454c42ed4db~mv2.png?originWidth=768&originHeight=960",
    link: "/services"
  },
  {
    id: 'delicate',
    title: "Delicate Fabrics",
    description: "Specialized steam treatment for silk, linen, and other delicate materials requiring extra care.",
    image: "https://static.wixstatic.com/media/bbbe8f_8f312843197d428e93a9a6acaccb41ff~mv2.png?originWidth=768&originHeight=960",
    link: "/services"
  }
];

const MARQUEE_TEXT = "PROFESSIONAL IRONING • STEAM PRESS • DRY CLEANING • STARCHING • ROLL PRESS • ";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground overflow-clip selection:bg-brandaccent selection:text-white">
      <style>{`
        .text-stroke {
          -webkit-text-stroke: 1px currentColor;
          color: transparent;
        }
        .clip-diagonal {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
        }
        .clip-diagonal-reverse {
          clip-path: polygon(0 15%, 100% 0, 100% 100%, 0 100%);
        }
      `}</style>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brandaccent z-50 origin-left"
        style={{ scaleX }}
      />

      <Header />

      <main className="w-full flex flex-col">

        {/* --- HERO SECTION --- */}
        {/* Replicating structure from inspiration image: Top Typography, Bottom Image Grid */}
        <section className="w-full max-w-[120rem] mx-auto min-h-screen flex flex-col pt-24 px-4 md:px-8 lg:px-12 pb-12">

          {/* Top Half: Typography & Nav */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 lg:mb-24 gap-8">
            <div className="max-w-4xl z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="font-heading text-sm md:text-base tracking-widest mb-4 text-brandaccent font-bold uppercase">
                  Premium Cloth Care Services
                </h2>
                <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tight text-brandaccent">
                  MY PRESS<br />
                  <span className="text-foreground">WALA</span>
                </h1>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-4 items-start lg:items-end"
            >
              <p className="font-paragraph text-lg md:text-xl max-w-xs text-right hidden lg:block mb-4">
                Smarter, crisper,<br />happier living.
              </p>
              <Link to="/contact">
                <Button className="rounded-full bg-foreground text-white hover:bg-brandaccent transition-colors duration-300 px-8 py-6 text-lg font-heading">
                  Book Service <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Bottom Half: 3-Column Image Grid (Parallax) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 h-[60vh] md:h-[70vh] w-full">
            {[
              { src: "https://static.wixstatic.com/media/bbbe8f_86f14bb335744feab91446181bddc65e~mv2.png?originWidth=576&originHeight=640", delay: 0.1, y: 20 },
              { src: "https://static.wixstatic.com/media/bbbe8f_724f332b48f84eb6b2f7754b28ec3538~mv2.png?originWidth=576&originHeight=640", delay: 0.2, y: -40 },
              { src: "https://static.wixstatic.com/media/bbbe8f_1dbcbec04d8e4110849fac3584161329~mv2.png?originWidth=576&originHeight=640", delay: 0.3, y: 30 }
            ].map((item, index) => (
              <ParallaxImageColumn key={index} src={item.src} delay={item.delay} yOffset={item.y} />
            ))}
          </div>
        </section>

        {/* --- MARQUEE SECTION --- */}
        <section className="w-full bg-secondary py-6 overflow-hidden border-y border-black">
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="flex items-center gap-8"
            >
              {[...Array(4)].map((_, i) => (
                <span key={i} className="font-heading text-4xl md:text-6xl font-bold text-secondary-foreground uppercase tracking-tight">
                  {MARQUEE_TEXT}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* --- INTRO / MISSION --- */}
        <section className="w-full max-w-[120rem] mx-auto px-4 md:px-8 lg:px-12 py-24 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <RevealText>
              <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-8">
                WE DON'T JUST PRESS CLOTHES. <span className="text-brandaccent">WE RESTORE CONFIDENCE.</span>
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-8">
            <p className="font-paragraph text-xl text-foreground/80 leading-relaxed">
              In a world where first impressions matter, your attire speaks before you do. My Press Wala brings professional, industrial-grade ironing and pressing services directly to your doorstep.
            </p>
            <div className="h-px w-full bg-foreground/20" />
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading text-4xl text-brandaccent mb-2">24h</h3>
                <p className="font-paragraph text-sm uppercase tracking-wider">Turnaround</p>
              </div>
              <div>
                <h3 className="font-heading text-4xl text-brandaccent mb-2">100%</h3>
                <p className="font-paragraph text-sm uppercase tracking-wider">Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- WHY CHOOSE US (Sticky Layout) --- */}
        <section className="w-full bg-foreground text-background py-24 lg:py-32 relative clip-diagonal">
          <div className="max-w-[120rem] mx-auto px-4 md:px-8 lg:px-12">
            <div className="grid lg:grid-cols-12 gap-12">

              {/* Sticky Title */}
              <div className="lg:col-span-4 relative">
                <div className="sticky top-32">
                  <div className="w-12 h-1 bg-brandaccent mb-8" />
                  <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl mb-8 text-white">
                    WHY<br />CHOOSE<br />US
                  </h2>
                  <p className="font-paragraph text-lg text-white/60 max-w-xs mb-8">
                    Experience the difference of professional care. We treat every garment as if it were our own.
                  </p>
                  <Link to="/services">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-none px-8 py-6">
                      Explore Services
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
                {FEATURES.map((feature, idx) => (
                  <FeatureCard key={feature.id} feature={feature} index={idx} />
                ))}
                {/* Decorative Filler Card */}
                <div className="bg-brandaccent p-8 md:p-12 flex flex-col justify-between min-h-[300px] group relative overflow-hidden">
                   <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                   <Star className="w-12 h-12 text-black mb-6 relative z-10" />
                   <div className="relative z-10">
                     <h3 className="font-heading text-3xl text-black mb-4">Premium Finish</h3>
                     <p className="font-paragraph text-black/80">Experience the crispness of a brand new shirt, every time.</p>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- SERVICES SHOWCASE (Alternating) --- */}
        <section className="w-full max-w-[120rem] mx-auto px-4 md:px-8 lg:px-12 py-24 lg:py-40">
          <div className="flex flex-col gap-24 lg:gap-40">
            {SERVICES.map((service, index) => (
              <ServiceSection key={service.id} service={service} index={index} />
            ))}
          </div>
        </section>

        {/* --- PROCESS STEPS --- */}
        <section className="w-full bg-secondary py-24 lg:py-32 border-t border-black">
          <div className="max-w-[120rem] mx-auto px-4 md:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <h2 className="font-heading text-4xl md:text-6xl text-secondary-foreground">HOW IT WORKS</h2>
              <p className="font-paragraph text-lg text-secondary-foreground/80 max-w-md text-right mt-4 md:mt-0">
                Simple, efficient, and designed around your schedule.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-black/20 -z-10" />

              {[
                { step: "01", title: "Schedule Pickup", desc: "Book online or call us. We come to your door." },
                { step: "02", title: "Expert Processing", desc: "Your clothes are inspected, treated, and pressed." },
                { step: "03", title: "Prompt Delivery", desc: "Fresh, crisp clothes delivered back to you." }
              ].map((item, i) => (
                <div key={i} className="relative bg-secondary pt-8 md:pt-0">
                  <div className="w-24 h-24 bg-black text-secondary rounded-full flex items-center justify-center font-heading text-3xl font-bold mb-8 border-4 border-secondary">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl mb-4">{item.title}</h3>
                  <p className="font-paragraph text-lg opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA SECTION --- */}
        <section className="w-full bg-brandaccent py-32 lg:py-48 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
          </div>

          <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-none">
                READY TO LOOK<br />SHARP?
              </h2>
              <p className="font-paragraph text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
                Join hundreds of satisfied customers who trust My Press Wala with their wardrobe.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="bg-white text-brandaccent hover:bg-black hover:text-white text-xl px-10 py-8 h-auto rounded-none transition-all duration-300">
                    Schedule Pickup
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-brandaccent text-xl px-10 py-8 h-auto rounded-none bg-transparent transition-all duration-300">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

// --- SUBCOMPONENTS ---

function ParallaxImageColumn({ src, delay, yOffset }: { src: string, delay: number, yOffset: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, yOffset * 2]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: "easeOut" }}
      className="relative w-full h-full overflow-hidden bg-gray-100 group"
    >
      <motion.div style={{ y, scale }} className="w-full h-full">
        <Image
          src={src}
          alt="Ironing Service"
          className="w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-90"
          width={600}
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
    </motion.div>
  );
}

function FeatureCard({ feature, index }: { feature: any, index: number }) {
  const Icon = feature.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white/5 border border-white/10 p-8 md:p-12 flex flex-col justify-between min-h-[300px] hover:bg-white/10 transition-colors duration-300"
    >
      <div className="w-16 h-16 bg-brandaccent/20 rounded-full flex items-center justify-center mb-8">
        <Icon className="w-8 h-8 text-brandaccent" />
      </div>
      <div>
        <h3 className="font-heading text-2xl md:text-3xl text-white mb-4">{feature.title}</h3>
        <p className="font-paragraph text-white/70 text-lg leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  );
}

function ServiceSection({ service, index }: { service: any, index: number }) {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}>

      {/* Image Side */}
      <div className="w-full lg:w-1/2 relative group">
        <div className={`absolute top-4 ${isEven ? '-left-4' : '-right-4'} w-full h-full border-2 border-brandaccent z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2`} />
        <div className="relative z-10 aspect-[4/5] overflow-hidden bg-gray-100">
          <Image
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            width={800}
          />
          {/* Overlay Tag */}
          <div className="absolute bottom-0 left-0 bg-white px-6 py-3">
             <span className="font-heading font-bold text-black uppercase tracking-wider text-sm">Premium Service</span>
          </div>
        </div>
      </div>

      {/* Content Side */}
      <div className="w-full lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-brandaccent font-heading text-6xl font-bold opacity-20">0{index + 1}</span>
            <div className="h-px flex-1 bg-foreground/20" />
          </div>

          <h3 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
            {service.title}
          </h3>

          <p className="font-paragraph text-xl text-foreground/70 mb-8 leading-relaxed max-w-lg">
            {service.description}
          </p>

          <ul className="space-y-3 mb-10">
            {['Professional Equipment', 'Fabric Protection', 'Quality Check'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-paragraph text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-brandaccent" />
                {item}
              </li>
            ))}
          </ul>

          <Link to={service.link}>
            <Button className="bg-foreground text-white hover:bg-brandaccent px-8 py-6 text-lg rounded-none transition-colors duration-300">
              View Details
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function RevealText({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
