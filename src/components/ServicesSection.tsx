import { motion } from "framer-motion";
import { 
  Code2, 
  Megaphone, 
  GraduationCap, 
  Globe,
  ArrowUpRight 
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    description: "80+ business-specific software categories including ERP, Accounting, Manufacturing, and more.",
    color: "from-primary to-blue-500",
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "Business, E-commerce & Dynamic websites with SEO-friendly structure and mobile responsive design.",
    color: "from-blue-500 to-violet-500",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "SEO, Google Ads, Social Media Marketing, WhatsApp & SMS campaigns for business growth.",
    color: "from-violet-500 to-pink-500",
  },
  {
    icon: GraduationCap,
    title: "Training & Placement",
    description: "100% practical training in Accounting, ERP, and Programming with placement assistance.",
    color: "from-accent to-orange-500",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(ellipse at center, hsl(199 89% 48% / 0.15) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
            Complete Digital <span className="gradient-text">Transformation</span> Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From software development to digital marketing, we provide end-to-end solutions to help your business thrive.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="group relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Gradient Glow on Hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} mb-5`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Arrow Link */}
                <motion.div
                  className="inline-flex items-center gap-1 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  Learn More
                  <ArrowUpRight className="w-4 h-4" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
