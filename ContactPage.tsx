import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Footer from '@/components/ui/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="w-full bg-foreground py-24">
        <div className="max-w-[100rem] mx-auto px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl text-primary-foreground mb-6">
              Contact Us
            </h1>
            <p className="font-paragraph text-xl text-primary-foreground/80 max-w-2xl">
              Get in touch with us for any inquiries, service bookings, or special requests. We're here to help.
            </p>
          </motion.div>
        </div>
      </section>
      {/* Contact Section */}
      <section className="w-full py-24">
        <div className="max-w-[100rem] mx-auto px-8 md:px-16">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-8">
                Send Us a Message
              </h2>

              {submitSuccess && (
                <div className="bg-secondary p-4 mb-6">
                  <p className="font-paragraph text-base text-secondary-foreground">
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-paragraph text-base text-foreground mb-2 block">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="border-2 border-foreground focus:border-brandaccent font-paragraph"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="font-paragraph text-base text-foreground mb-2 block">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="border-2 border-foreground focus:border-brandaccent font-paragraph"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="font-paragraph text-base text-foreground mb-2 block">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-2 border-foreground focus:border-brandaccent font-paragraph"
                    placeholder="+91 8757728679"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-paragraph text-base text-foreground mb-2 block">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="border-2 border-foreground focus:border-brandaccent font-paragraph min-h-[150px]"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="bg-brandaccent hover:bg-brandaccent/90 text-primary-foreground font-paragraph text-lg px-12 py-6 h-auto w-full md:w-auto"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-12"
            >
              <div>
                <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-8">
                  Get In Touch
                </h2>
                <p className="font-paragraph text-lg text-foreground/70 mb-8">
                  Reach out to us through any of the following channels. We're available to assist you with all your ironing and pressing needs.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4 p-6 border-2 border-foreground">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-2">
                      Phone
                    </h3>
                    <p className="font-paragraph text-base text-foreground/70">9527067308</p>
                    <p className="font-paragraph text-sm text-foreground/60 mt-1">
                      Mon-Sat: 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-brandaccent">
                  <div className="w-12 h-12 bg-foreground flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-primary-foreground mb-2">
                      Email
                    </h3>
                    <p className="font-paragraph text-base text-primary-foreground/90">
                      info@mypresswala.com
                      yogayatra@gmail.com
                    </p>
                    <p className="font-paragraph text-sm text-primary-foreground/80 mt-1">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 border-2 border-foreground">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-2">
                      Location
                    </h3>
                    <p className="font-paragraph text-base text-foreground/70">
                      Electronic city phase 1 Bengaluru, karnataka<br />
                      India - 560001<br/>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="w-full bg-secondary py-24">
        <div className="max-w-[100rem] mx-auto px-8 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-secondary-foreground mb-6">
              Visit Our Location
            </h2>
            <p className="font-paragraph text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
              Drop by our service center to discuss your requirements in person. We're conveniently located and easy to find.
            </p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
