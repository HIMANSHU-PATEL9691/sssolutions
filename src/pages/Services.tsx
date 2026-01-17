import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { 
  Code2, 
  Globe, 
  Megaphone, 
  GraduationCap,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const allServices = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Custom software solutions tailored to your business needs with 80+ industry-specific categories.",
    gradient: "from-primary to-blue-500",
    features: [
      "Accounting & Billing Software",
      "Manufacturing ERP Systems",
      "Construction & Project Management",
      "School & Education ERP",
      "Retail & Distribution Software",
      "Service Industry Solutions",
      "Inventory Management",
      "Custom Business Applications"
    ],
    details: "We deliver industry-focused, scalable and easy-to-use solutions for small, medium and large businesses. Our software is designed to streamline your operations, reduce costs, and improve efficiency."
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "Professional web solutions from business websites to complex e-commerce platforms.",
    gradient: "from-blue-500 to-violet-500",
    features: [
      "Business & Corporate Websites",
      "Dynamic & Admin Panel Websites",
      "E-Commerce Platforms",
      "Mobile Responsive Design",
      "SEO-Friendly Structure",
      "Domain & Hosting Setup",
      "SSL Security Certificates",
      "Website Maintenance"
    ],
    details: "Our websites are built with modern technologies, ensuring fast loading times, excellent user experience, and mobile responsiveness across all devices."
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & Promotion",
    description: "Comprehensive digital marketing strategies to grow your online presence and generate leads.",
    gradient: "from-violet-500 to-pink-500",
    features: [
      "Search Engine Optimization (SEO)",
      "Google Ads & Paid Campaigns",
      "Social Media Marketing",
      "WhatsApp Blaster (Bulk Messaging)",
      "SMS Blaster (Promotional & Transactional)",
      "Google Blaster (Business Number Finder)",
      "Lead Generation Campaigns",
      "Local Business Promotion"
    ],
    details: "Our digital marketing experts use data-driven strategies to increase your brand visibility, drive targeted traffic, and convert visitors into customers."
  },
  {
    icon: GraduationCap,
    title: "Training & Placement Programs",
    description: "Industry-ready training programs with 100% practical approach and placement assistance.",
    gradient: "from-accent to-orange-500",
    features: [
      "Accounting & ERP Training",
      "Tally with GST",
      "Programming Languages (C, C++, Java, Python)",
      "Web Development (HTML, CSS, JavaScript)",
      "Frontend Development",
      "Database Management (MySQL)",
      "Live Project Experience",
      "Interview & Resume Support"
    ],
    details: "Our training programs are designed by industry experts with 100% practical training, live projects, and guaranteed placement assistance (terms apply)."
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(ellipse at center, hsl(199 89% 48% / 0.15) 0%, transparent 70%)",
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-4 mb-6">
              Complete Digital{" "}
              <span className="gradient-text">Transformation Solutions</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              From custom software development to digital marketing, we provide end-to-end solutions 
              to help your business thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {allServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`py-16 ${index !== allServices.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl md:text-3xl font-bold">{service.title}</h2>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
                  <p className="text-muted-foreground mb-8">{service.details}</p>

                  {/* CTA */}
                  <Button variant="hero" size="lg" className="group">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Features Grid */}
                <div className={`grid sm:grid-cols-2 gap-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  {service.features.map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-6">
              What Makes Our Services{" "}
              <span className="gradient-text">Stand Out</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Expert Team", desc: "50+ skilled professionals with 15+ years of combined experience" },
              { title: "Custom Solutions", desc: "Tailored to your specific business needs and workflows" },
              { title: "24/7 Support", desc: "Round-the-clock technical support for all our clients" },
              { title: "Affordable Pricing", desc: "Competitive prices with flexible payment options" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center"
              >
                <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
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

export default Services;
