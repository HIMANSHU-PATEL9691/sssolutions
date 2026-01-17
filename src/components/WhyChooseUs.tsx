import { motion } from "framer-motion";
import { 
  Zap, 
  HeartHandshake, 
  Headphones, 
  TrendingUp,
  Shield,
  Users
} from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Fast Implementation",
    description: "Quick deployment and setup with minimal disruption to your business operations.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Solutions",
    description: "Customized software tailored to your specific business needs and workflows.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock technical support to ensure your systems run smoothly.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Growth",
    description: "Solutions that grow with your business, from startup to enterprise level.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with regular backups and data protection.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "50+ skilled professionals with 15+ years of combined industry experience.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-40 right-0 w-72 h-72 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-40 left-0 w-96 h-96 rounded-full bg-gradient-to-br from-accent/10 to-transparent blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
              Your Trusted Partner for{" "}
              <span className="gradient-text">Digital Success</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              With over 15 years of combined experience and 1000+ satisfied customers, 
              we deliver reliable, scalable solutions that drive real business results.
            </p>

            {/* Highlight Box */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-2">100% Satisfaction Guarantee</h4>
                  <p className="text-muted-foreground text-sm">
                    We stand behind our solutions with comprehensive support and continuous updates to ensure your success.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div
                  className="group p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <reason.icon className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-display font-bold mb-2 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
