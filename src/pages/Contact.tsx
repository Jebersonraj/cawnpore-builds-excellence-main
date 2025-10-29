import { motion } from "framer-motion";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import qrCodeImage from '/src/qrcode.png';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to a backend
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
    };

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
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
                        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                            Get in touch with us to discuss your engineering and construction needs. We're here to help.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="mt-2"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="mt-2"
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                        id="message"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="mt-2 min-h-[150px]"
                                        placeholder="Tell us about your project requirements..."
                                    />
                                </div>
                                <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-white">
                                    Send Message <Send className="ml-2 h-5 w-5" />
                                </Button>
                            </form>
                        </motion.div>

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                                <p className="text-muted-foreground mb-8">
                                    Reach out to us through any of the following channels. We're committed to responding promptly to all inquiries.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {/* Email */}
                                <div className="flex items-start gap-4 bg-card border border-border rounded-lg p-6">
                                    <Mail className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold mb-2">Email</h3>
                                        <a
                                            href="mailto:cawnporekknpp@gmail.com"
                                            className="text-muted-foreground hover:text-accent transition-colors block"
                                        >
                                            cawnporekknpp@gmail.com
                                        </a>
                                        <a
                                            href="mailto:cawnporechry@rediffmail.com"
                                            className="text-muted-foreground hover:text-accent transition-colors block"
                                        >
                                            cawnporechry@rediffmail.com
                                        </a>
                                    </div>
                                </div>

                                {/* Site Office */}
                                <div className="flex items-start gap-4 bg-card border border-border rounded-lg p-6">
                                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold mb-2">Site Office</h3>
                                        <p className="text-muted-foreground">
                                            Kudankulam P.O.<br />
                                            Tirunelveli District<br />
                                            Tamil Nadu - 627106
                                        </p>
                                    </div>
                                </div>

                                {/* Head Office */}
                                <div className="flex items-start gap-4 bg-card border border-border rounded-lg p-6">
                                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold mb-2">Head Office</h3>
                                        <p className="text-muted-foreground">
                                            Padipurakal Building<br />
                                            Thrickodithanam P.O<br />
                                            Changanacherry, Kerala - 685105
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* QR Code Section - Updated */}
                            <div className="bg-muted/50 border border-border rounded-lg p-6 text-center">
                                <h3 className="font-semibold mb-4">Scan to Locate Us</h3>
                                {/* Replaced the MapPin icon with your QR code image */}
                                <div className="w-48 h-48 mx-auto bg-card rounded-lg flex items-center justify-center overflow-hidden">
                                    <img src={qrCodeImage} alt="QR Code for Location" className="w-full h-full object-contain" />
                                </div>
                                <p className="text-sm text-muted-foreground mt-4">Scan this QR Code for our Head Office location</p>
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