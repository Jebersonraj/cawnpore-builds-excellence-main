import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Eye, Award, Users } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
              Building excellence in engineering and construction since 1978 with unwavering commitment to quality and safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                A Legacy of Excellence Since 1978
              </h2>
              <p className="text-muted-foreground mb-4">
                Cawnpore Engineering and Construction is a registered partnership firm that has been at the forefront 
                of engineering and industrial projects for over four decades. Our journey began in 1978, and since then, 
                we have established ourselves as trusted partners for some of India's most critical infrastructure projects.
              </p>
              <p className="text-muted-foreground mb-4">
                Specializing in mechanical works, civil construction, and instrumentation, we provide comprehensive 
                turnkey solutions that encompass every phase of project execution—from planning and design to 
                installation, commissioning, and ongoing maintenance.
              </p>
              <p className="text-muted-foreground">
                Our partnerships with prestigious organizations like the Nuclear Power Corporation of India Limited (NPCIL) 
                and the Indian Space Research Organization (ISRO) reflect our technical expertise, reliability, and commitment 
                to excellence in delivering complex projects that contribute to India's growth and technological advancement.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src={aboutTeam}
                alt="Our Team"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Eye className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-muted-foreground">
                Executing our contracts with 100% commitment to safety, uncompromising in quality, 
                and ensuring scheduled completion ahead of client's requirements. We envision being 
                the most trusted partner for complex engineering and construction projects across India.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-10 w-10 text-accent" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-muted-foreground">
                Delivering sustainable engineering excellence through innovation, expertise, and ethical standards. 
                We are committed to providing turnkey solutions that exceed expectations while maintaining the highest 
                standards of safety, quality, and environmental responsibility.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The principles that guide every decision we make and every project we undertake.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Quality",
                description: "Uncompromising standards in execution and delivery",
              },
              {
                icon: Target,
                title: "Safety",
                description: "100% commitment to safety protocols and zero-harm culture",
              },
              {
                icon: Users,
                title: "Integrity",
                description: "Ethical practices and transparent communication",
              },
              {
                icon: Eye,
                title: "Innovation",
                description: "Continuous improvement and technological advancement",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <value.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { number: "45+", label: "Years of Experience" },
                { number: "100%", label: "Safety Commitment" },
                { number: "4+", label: "Major National Clients" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.number}</div>
                  <div className="text-lg text-primary-foreground/80">{stat.label}</div>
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

export default About;
