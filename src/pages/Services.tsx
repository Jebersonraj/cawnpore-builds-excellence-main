import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Wrench, Building2, Gauge, Construction, Cog, Thermometer } from "lucide-react";
import mechanicalImg from "@/assets/services-mechanical.jpg";
import civilImg from "@/assets/services-civil.jpg";
import instrumentationImg from "@/assets/services-instrumentation.jpg";

const services = [
  {
    icon: Wrench,
    title: "Mechanical Works",
    description: "Comprehensive mechanical engineering services including structural work, piping, equipment erection, large steel tanks, hot & cold insulation, and operation & maintenance.",
    image: mechanicalImg,
    details: [
      "Structural Fabrication",
      "Piping Systems",
      "Equipment Erection",
      "Large Steel Tanks",
      "Hot & Cold Insulation",
      "Operation & Maintenance",
    ],
  },
  {
    icon: Building2,
    title: "Civil Works",
    description: "Expert civil construction services focused on RCC framed structures and related infrastructure development for industrial projects.",
    image: civilImg,
    details: [
      "RCC Framed Structures",
      "Industrial Buildings",
      "Foundation Work",
      "Structural Repairs",
      "Site Development",
    ],
  },
  {
    icon: Gauge,
    title: "Instrumentation",
    description: "Precision installation of sensors, instrumentation tubes, process loop cabling, and termination for control systems.",
    image: instrumentationImg,
    details: [
      "Sensor Installation",
      "Instrumentation Tubes",
      "Process Loop Cabling",
      "Termination Services",
      "Control Systems Integration",
    ],
  },
  {
    icon: Construction,
    title: "Heavy Crane Operations",
    description: "Specialized services in dismantling, transportation, assembly, commissioning, and load testing of large capacity cranes including LR-11350 Liebherr Heavy Duty Crawler Crane.",
    details: [
      "Crane Dismantling",
      "Transportation & Logistics",
      "Assembly & Commissioning",
      "Load Testing",
      "Operation of Electric Cranes & Hoists",
    ],
  },
  {
    icon: Cog,
    title: "Facility Operations",
    description: "Complete operation and maintenance of fabrication facilities, machine shops, and chiller plant installations for nuclear power projects.",
    details: [
      "Fabrication Facility Operations",
      "Machine Shop Management",
      "Chiller Plant Installation",
      "Equipment Commissioning",
      "Preventive Maintenance",
    ],
  },
  {
    icon: Thermometer,
    title: "Specialized Services",
    description: "Expert assistance in reactor component dismantling, thermal insulation, and critical maintenance during refueling shutdowns.",
    details: [
      "Reactor Component Dismantling",
      "Thermal Insulation",
      "Refueling Shutdown Support",
      "Pipeline Insulation",
      "Nuclear Project Specialization",
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container-custom px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
              We provide a wide range of engineering and construction services with precision and reliability, 
              specializing in turnkey solutions for complex industrial projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                {service.image && (
                  <div className="h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="h-8 w-8 text-accent" />
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span className="text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive service portfolio ensures complete project execution from planning to commissioning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Engineering Construction Service",
              "Works Contracts",
              "Turnkey Project Solutions",
              "Quality Assurance & Control",
              "Safety Management",
              "Timely Project Delivery",
            ].map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-accent transition-colors"
              >
                <p className="font-semibold">{capability}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
