import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { 
  Calculator, 
  Factory, 
  Building2, 
  School, 
  Shirt, 
  Store,
  Wrench,
  MessageSquare,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const softwareCategories = [
  {
    icon: Calculator,
    title: "Accounting & Billing Software",
    description: "Complete financial management solution for businesses of all sizes with GST compliance.",
    gradient: "from-emerald-500 to-teal-500",
    features: [
      "Accounting & Billing Management",
      "GST / Tax Billing Support",
      "Inventory & Stock Management",
      "Receipt & Payment Entry",
      "Customer & Vendor Ledger",
      "Outstanding & Due Management",
      "Profit & Loss, Balance Sheet & Reports",
      "Bill on WhatsApp"
    ],
  },
  {
    icon: Factory,
    title: "Manufacturing Management Software",
    description: "End-to-end manufacturing ERP solution for production planning and control.",
    gradient: "from-blue-500 to-indigo-500",
    features: [
      "Raw Material Inventory Management",
      "Bill of Material (BOM)",
      "Production Planning & Scheduling",
      "Work Order Management",
      "Daily & Monthly Production Reports",
      "Finished Goods Stock Management",
      "Production Cost & Profit Analysis",
      "MIS Report"
    ],
  },
  {
    icon: Building2,
    title: "Construction & Project Management",
    description: "Comprehensive project management solution for construction businesses.",
    gradient: "from-orange-500 to-red-500",
    features: [
      "Project / Site Creation",
      "Material Issue & Consumption Tracking",
      "Site-wise Expense Management",
      "Contractor & Labor Management",
      "Project Budget & Cost Control",
      "Project Progress Tracking",
      "Project-wise Profit & Loss Reports",
      "Multi-site Dashboard"
    ],
  },
  {
    icon: School,
    title: "Easy School ERP",
    description: "Complete school management system for educational institutions.",
    gradient: "from-violet-500 to-purple-500",
    features: [
      "Student Admission & Profile Management",
      "CCG System (Class – Course – Grade Control)",
      "Attendance Management",
      "Exam & Result Management",
      "Fees & Accounting Management",
      "Teacher & Staff Management",
      "Timetable & Library Management",
      "Parent Portal & Notifications"
    ],
  },
  {
    icon: Shirt,
    title: "Laundry Management Software",
    description: "Specialized laundry management for hotels, hospitals, and laundry businesses.",
    gradient: "from-pink-500 to-rose-500",
    features: [
      "Laundry Order & Linen Tracking",
      "Tent Item Issue & Return Management",
      "Asset & Inventory Control",
      "Hospital Ward-wise Linen Tracking",
      "Hotel Room-wise Laundry Management",
      "Damage / Loss Tracking",
      "Billing & Outstanding Reports",
      "Customer Portal"
    ],
  },
  {
    icon: Store,
    title: "Retail, Wholesale & Distribution",
    description: "Complete POS and distribution management for retail businesses.",
    gradient: "from-amber-500 to-yellow-500",
    features: [
      "POS Billing",
      "Barcode Billing & Printing",
      "Multi-Godown Stock Management",
      "Customer & Supplier Management",
      "Purchase / Sales Tracking",
      "Outstanding & Payment Reports",
      "Loyalty Program Management",
      "E-commerce Integration"
    ],
  },
  {
    icon: Wrench,
    title: "Service Industry Software",
    description: "AMC and service management solution for service-based businesses.",
    gradient: "from-cyan-500 to-blue-500",
    features: [
      "Service Order Management",
      "AMC & Contract Management",
      "Customer Complaint Tracking",
      "Technician Assignment",
      "Service Billing & Reports",
      "Preventive Maintenance Scheduling",
      "Spare Parts Inventory",
      "Mobile App for Technicians"
    ],
  },
  {
    icon: MessageSquare,
    title: "Digital Marketing Tools",
    description: "Powerful marketing automation tools for business growth.",
    gradient: "from-green-500 to-emerald-500",
    features: [
      "WhatsApp Blaster (Bulk Messaging)",
      "SMS Blaster (Promotional & Transactional)",
      "Google Blaster (Business Number Finder)",
      "Contact & Campaign Management",
      "Lead Generation Tools",
      "Email Marketing Integration",
      "Analytics & Reporting",
      "Template Management"
    ],
  },
];

const Software = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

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
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Software Solutions</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-4 mb-6">
              <span className="gradient-text">80+ Industry-Specific</span>{" "}
              Software Categories
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Scalable and easy-to-use solutions designed for small, medium, and large 
              businesses across all industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Software Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {softwareCategories.map((software, index) => (
              <motion.div
                key={software.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <motion.button
                  onClick={() => setSelectedCategory(selectedCategory === index ? null : index)}
                  className={`w-full text-left group relative h-full p-6 rounded-2xl bg-card border transition-all duration-500 ${
                    selectedCategory === index 
                      ? "border-primary ring-2 ring-primary/20" 
                      : "border-border hover:border-primary/30"
                  }`}
                  whileHover={{ y: -5 }}
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${software.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${software.gradient} mb-4`}>
                    <software.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {software.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {software.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-4 flex items-center text-primary text-sm font-medium">
                    {selectedCategory === index ? "Hide Details" : "View Details"}
                    <ArrowRight className={`w-4 h-4 ml-1 transition-transform ${selectedCategory === index ? "rotate-90" : ""}`} />
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Expanded Details */}
          {selectedCategory !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-16"
            >
              <div className="p-8 rounded-2xl bg-card border border-border">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${softwareCategories[selectedCategory].gradient} flex items-center justify-center`}>
                        {(() => {
                          const Icon = softwareCategories[selectedCategory].icon;
                          return <Icon className="w-8 h-8 text-white" />;
                        })()}
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold">
                          {softwareCategories[selectedCategory].title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-lg mb-6">
                      {softwareCategories[selectedCategory].description}
                    </p>
                    <Button variant="hero" size="lg" className="group">
                      Request Demo
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {softwareCategories[selectedCategory].features.map((feature, i) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* All Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">All-in-One Solution</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-6">
              Common Features Across{" "}
              <span className="gradient-text">All Software</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Cloud & Local Installation",
              "Multi-User Access",
              "Data Backup & Security",
              "Custom Reports",
              "WhatsApp Integration",
              "SMS Alerts",
              "Mobile Responsive",
              "24/7 Support",
              "Regular Updates",
              "Training Included",
              "Data Import/Export",
              "Role-Based Access",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium">{feature}</span>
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

export default Software;
