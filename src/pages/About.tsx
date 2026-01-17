import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { 
  Users, 
  Trophy, 
  Target, 
  Award,
  CheckCircle2,
  Building2,
  Rocket,
  ShieldCheck,
  Zap
} from "lucide-react";
import { CTASection } from "@/components/CTASection";

const companyStats = [
  { icon: Users, value: "1000+", label: "Trusted Customers" },
  { icon: Trophy, value: "50+", label: "Skilled Employees" },
  { icon: Target, value: "15+", label: "Years Experience" },
  { icon: Award, value: "5+", label: "Years Established" },
];

const values = [
  {
    title: "Innovation",
    icon: Rocket,
    description: "Continuously evolving our solutions with the latest technology to stay ahead of industry trends.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Quality",
    icon: ShieldCheck,
    description: "Delivering robust, reliable, and scalable software that exceeds client expectations.",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Customer Focus",
    icon: Users,
    description: "Putting our clients first with personalized solutions and dedicated support.",
    color: "from-orange-500 to-yellow-500"
  },
  {
    title: "Integrity",
    icon: Zap,
    description: "Building trust through transparency, honesty, and ethical business practices.",
    color: "from-green-500 to-emerald-500"
  },
];
const milestones = [
  {
    year: "2019",
    event: "Company Founded",
    description:
      "Founded with a vision to empower businesses through innovative technology solutions.",
  },
  {
    year: "2021",
    event: "Team Expansion",
    description:
      "Expanded our team to 25+ skilled professionals across development and marketing.",
  },
  {
    year: "2023",
    event: "Training Programs Launched",
    description:
      "Introduced industry-focused training & placement programs with a hands-on approach.",
  },
  {
    year: "2024",
    event: "1000+ Clients Milestone",
    description:
      "Successfully delivered solutions to over 1000 clients across multiple industries.",
  },
  {
    year: "2025",
    event: "Product Innovation & AI Integration",
    description:
      "Launched advanced software solutions with AI-driven features to enhance business efficiency.",
  },
  {
    year: "2026",
    event: "Global Expansion",
    description:
      "Expanded services beyond domestic markets, supporting clients across multiple countries.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="pt-40 pb-24 relative">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase bg-primary/10 text-primary rounded-full border border-primary/20"
            >
              Who We Are
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Driving the Future of{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-cyan-400">
                Digital Business
              </span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              S.S. Solution isn't just a software provider; we are your strategic 
              technology partner, dedicated to scaling your operations with 
              precision-engineered digital tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Glass Stats Section */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {companyStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-card/40 backdrop-blur-md border border-border/50 hover:border-primary/50 hover:bg-card/60 transition-all duration-500 text-center"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-4 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl md:text-4xl font-bold mb-1 tracking-tighter">{stat.value}</h3>
                <p className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story / Bento Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-8">
            <motion.div 
              className="lg:col-span-7 flex flex-col justify-center"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Our mission is to build <br />
                <span className="text-primary underline underline-offset-8 decoration-primary/30">Technology that scales.</span>
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed pr-8">
                <p>
                  Since 2019, S.S. Solution has bridged the gap between complex enterprise technology 
                  and everyday business operations. We believe software should be an asset, not a hurdle.
                </p>
                <p>
                  With a combined team experience of 15+ years, we’ve specialized in 80+ categories 
                  of software, ensuring that whether you are a retail shop or a manufacturing giant, 
                  you have the tools to compete in a digital-first world.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 rounded-3xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/10 flex items-center justify-center">
                  <Building2 className="w-12 h-12 text-primary/40" />
                </div>
                <div className="h-64 rounded-3xl bg-secondary/50 border border-border flex flex-col p-6 justify-end">
                  <h4 className="font-bold text-xl mb-2">Quality First</h4>
                  <p className="text-sm text-muted-foreground">Excellence in every single line of code we write.</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 rounded-3xl bg-secondary/50 border border-border flex flex-col p-6 justify-end">
                  <h4 className="font-bold text-xl mb-2">Expert Team</h4>
                  <p className="text-sm text-muted-foreground">50+ professionals dedicated to your growth.</p>
                </div>
                <div className="h-48 rounded-3xl bg-gradient-to-tr from-cyan-500/10 to-primary/10 border border-primary/10 flex items-center justify-center">
                   <Target className="w-12 h-12 text-primary/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary/20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Principles</h2>
            <p className="text-muted-foreground">The foundation of everything we build.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-[2rem] bg-card border border-border hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Vertical Timeline */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold">Our Evolution</h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent -translate-x-1/2 hidden md:block" />

            {milestones.map((m, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center gap-8 mb-20 last:mb-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-left' : 'md:text-right text-left'} w-full`}>
                   <span className="text-4xl font-black opacity-10 block mb-2">{m.year}</span>
                   <h4 className="text-2xl font-bold text-primary mb-2">{m.event}</h4>
                   <p className="text-muted-foreground">{m.description}</p>
                </div>
                
                <div className="relative z-10 w-12 h-12 rounded-full bg-background border-4 border-primary flex items-center justify-center shadow-[0_0_20px_rgba(var(--primary),0.2)]">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default About;