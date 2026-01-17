import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Corporate Office",
    details: ["Indore, Madhya Pradesh", "India – 452001"],
  },
  {
    icon: Phone,
    title: "Phone Support",
    details: ["+91 70006 68684", "+91 92294 38494"],
  },
  {
    icon: Mail,
    title: "Official Email",
    details: ["sssolutionindore@gmail.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday – Saturday", "09:00 AM – 07:00 PM"],
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-semibold tracking-widest text-sm uppercase"
          >
            Contact Information
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-6xl font-bold mt-4 mb-6"
          >
            Connect With <span className="gradient-text">S. S. Solution</span>
          </motion.h1>

          <p className="text-muted-foreground text-lg md:text-xl">
            We are a professional IT & software services company.  
            Reach out to us for business inquiries, enterprise solutions,
            partnerships, or support.
          </p>
        </div>
      </section>

      {/* INFO CARDS */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center hover:border-primary/30 transition"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-blue-500 mb-4">
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                {info.details.map((d, i) => (
                  <p key={i} className="text-muted-foreground text-sm">
                    {d}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* BUSINESS CONTACT SECTION */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* LEFT – BUSINESS INFO */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="p-8 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold font-display">
                    Business Inquiries
                  </h2>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  For enterprise software solutions, ERP systems,
                  custom development, digital marketing, or training programs,
                  please contact our business team using the options below.
                </p>

                <div className="space-y-4">
                  <a
                    href="tel:+917000668684"
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    <span>Call Business Support</span>
                  </a>

                  <a
                    href="mailto:sssolutionindore@gmail.com"
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition"
                  >
                    <Mail className="w-5 h-5 text-primary" />
                    <span>Email Our Team</span>
                  </a>

                  <a
                    href="https://wa.me/917000668684"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 hover:bg-green-500/20 transition text-green-600"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp Business Chat</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT – MAP */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-[380px] rounded-2xl bg-card border border-border flex flex-col items-center justify-center text-center">
                <MapPin className="w-12 h-12 text-primary mb-4" />
                <p className="font-semibold">Our Office Location</p>
                <p className="text-muted-foreground text-sm">
                  Indore, Madhya Pradesh, India
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Google Maps integration can be added here
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
