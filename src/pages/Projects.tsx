import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Building, Atom, Rocket } from "lucide-react";
import projectNuclear from "@/assets/project-nuclear.jpg";

const Projects = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
              We take pride in executing critical contracts for national organizations that drive India's growth and technological advancement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Clients Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Esteemed Clients</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Trusted partners in India's most critical infrastructure and research projects.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* NPCIL Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg overflow-hidden shadow-lg"
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Atom className="h-10 w-10 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">NPCIL</h3>
                    <p className="text-muted-foreground">Nuclear Power Corporation of India Limited</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Providing comprehensive engineering and construction services for nuclear power projects, 
                  including operation and maintenance of fabrication facilities, reactor component handling, 
                  and critical infrastructure development.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Mechanical works and equipment erection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Operation of fabrication facilities and machine shops</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Reactor component dismantling during refueling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Thermal insulation of pipelines and equipment</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* ISRO Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg overflow-hidden shadow-lg"
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Rocket className="h-10 w-10 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">ISRO</h3>
                    <p className="text-muted-foreground">Indian Space Research Organization</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Supporting India's space program through specialized engineering services, 
                  precision fabrication, and installation of critical infrastructure for space research facilities.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Precision mechanical fabrication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Specialized equipment installation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Civil infrastructure development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">Quality-critical construction services</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Project Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src={projectNuclear}
              alt="Nuclear Power Project"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Commitment</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  icon: Building,
                  title: "Quality Excellence",
                  description: "Uncompromising standards in every aspect of project execution",
                },
                {
                  icon: Atom,
                  title: "Safety First",
                  description: "100% commitment to safety protocols and risk management",
                },
                {
                  icon: Rocket,
                  title: "Timely Delivery",
                  description: "Scheduled completion ahead of client requirements",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-lg p-6"
                >
                  <item.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
