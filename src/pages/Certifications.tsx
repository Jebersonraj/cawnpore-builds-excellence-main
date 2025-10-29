import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, Award, CheckCircle, FileCheck } from "lucide-react";

const certifications = [
  {
    icon: Shield,
    title: "Safety Certifications",
    description: "Comprehensive safety management systems certified by national authorities ensuring zero-harm workplace culture.",
  },
  {
    icon: Award,
    title: "Quality Management",
    description: "ISO-certified quality management systems for consistent excellence in project execution and delivery.",
  },
  {
    icon: CheckCircle,
    title: "Industry Standards",
    description: "Compliance with all relevant national and international engineering and construction standards.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    description: "Full compliance with NPCIL and ISRO regulatory requirements for critical infrastructure projects.",
  },
];

const Certifications = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Certifications</h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
              We hold multiple industry-recognized certifications ensuring the highest quality and safety standards in all our operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <cert.icon className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-3">{cert.title}</h3>
                <p className="text-muted-foreground">{cert.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Commitment Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-muted/50 rounded-lg p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Commitment to Excellence</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Our certifications reflect our unwavering commitment to maintaining the highest standards of safety, 
              quality, and professional excellence in every project we undertake. We continuously invest in training 
              and process improvements to ensure we remain at the forefront of industry best practices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                "Safety First Culture",
                "Quality Assurance Systems",
                "Regulatory Compliance",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-4 font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Standards Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Standards & Compliance</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
              We adhere to stringent national and international standards across all our operations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "ISO Quality Standards",
                "Safety Management Systems",
                "Environmental Compliance",
                "Industry Best Practices",
                "NPCIL Standards",
                "ISRO Requirements",
                "Engineering Codes",
                "Construction Standards",
              ].map((standard, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors"
                >
                  <CheckCircle className="h-8 w-8 text-accent mx-auto mb-3" />
                  <p className="font-semibold text-sm">{standard}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need More Information?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contact us to learn more about our certifications and quality management systems.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Certifications;
