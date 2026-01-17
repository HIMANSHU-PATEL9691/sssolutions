import { motion } from "framer-motion";
import { 
  Calculator, 
  Factory, 
  Building2, 
  School, 
  Shirt, 
  Store,
  Wrench,
  MessageSquare,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

const softwareCategories = [
  {
    icon: Calculator,
    title: "Accounting & Billing",
    features: ["GST/Tax Billing", "Inventory Management", "Ledger & Reports", "Bill on WhatsApp"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Factory,
    title: "Manufacturing ERP",
    features: ["BOM & Production Planning", "Work Order Management", "Cost Analysis", "MIS Reports"],
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Building2,
    title: "Construction Management",
    features: ["Project Tracking", "Material Consumption", "Contractor Management", "Budget Control"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: School,
    title: "Easy School ERP",
    features: ["Admission Management", "Exam & Results", "Fees Accounting", "Timetable & Library"],
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Shirt,
    title: "Laundry Management",
    features: ["Order & Linen Tracking", "Hospital/Hotel Tracking", "Asset Control", "Billing & Reports"],
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Store,
    title: "Retail & Distribution",
    features: ["POS Billing", "Barcode System", "Multi-Godown Stock", "Sales Tracking"],
    gradient: "from-amber-500 to-yellow-500",
  },
  {
    icon: Wrench,
    title: "Service Industry",
    features: ["AMC Management", "Complaint Tracking", "Technician Assignment", "Service Billing"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: MessageSquare,
    title: "Digital Marketing Tools",
    features: ["WhatsApp Blaster", "SMS Campaigns", "Google Scraper", "Lead Generation"],
    gradient: "from-green-500 to-emerald-500",
  },
];

export const SoftwareSection = () => {
  return (
    <section id="software" className="relative py-24 bg-secondary/30 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Software Solutions</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
            <span className="gradient-text">80+ Industry-Specific</span> Software Categories
          </h2>
          <p className="text-muted-foreground text-lg">
            Scalable and easy-to-use solutions designed for small, medium, and large businesses across all industries.
          </p>
        </motion.div>

        {/* Software Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {softwareCategories.map((software, index) => (
            <motion.div
              key={software.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <motion.div
                className="group relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
                whileHover={{ y: -5 }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${software.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${software.gradient} mb-4`}>
                  <software.icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold mb-4 group-hover:text-primary transition-colors">
                  {software.title}
                </h3>

                {/* Features List */}
                <ul className="space-y-2">
                  {software.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="hero" size="xl">
            Explore All Software Solutions
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
