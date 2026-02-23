import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Footer from '@/components/ui/Footer';
import { Image } from '@/components/ui/image';
import { IroningServices } from '@/entities';
import { BaseCrudService } from '@/integrations';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const [services, setServices] = useState<IroningServices[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setIsLoading(true);
      const result = await BaseCrudService.getAll<IroningServices>('ironingservices');
      setServices(result.items);
    } catch (error) {
      console.error('Failed to load services:', error);
    } finally {
      setIsLoading(false);
    }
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
              Our Services
            </h1>
            <p className="font-paragraph text-xl text-primary-foreground/80 max-w-2xl">
              Professional ironing and cloth pressing services tailored to your needs. Quality care for every garment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full py-24">
        <div className="max-w-[100rem] mx-auto px-8 md:px-16">
          <div className="min-h-[400px]">
            {isLoading ? null : services.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <motion.div
                    key={service._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group"
                  >
                    <Link to={`/services/${service._id}`}>
                      <div className="border-2 border-foreground hover:border-brandaccent transition-all duration-300 overflow-hidden">
                        {/* Image */}
                        {service.serviceImage && (
                          <div className="relative h-64 overflow-hidden">
                            <Image
                              src={service.serviceImage}
                              alt={service.serviceName || 'Service image'}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              width={400}
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="p-6 bg-background">
                          <h3 className="font-heading text-2xl text-foreground mb-3 group-hover:text-brandaccent transition-colors">
                            {service.serviceName}
                          </h3>

                          {service.description && (
                            <p className="font-paragraph text-base text-foreground/70 mb-4 line-clamp-2">
                              {service.description}
                            </p>
                          )}

                          <div className="flex justify-between items-center">
                            <div>
                              {service.price !== undefined && (
                                <p className="font-heading text-3xl text-brandaccent">
                                  ₹{service.price}
                                </p>
                              )}
                              {service.estimatedTime && (
                                <div className="flex items-center gap-2 mt-2">
                                  <Clock className="h-4 w-4 text-foreground/60" />
                                  <span className="font-paragraph text-sm text-foreground/60">
                                    {service.estimatedTime}
                                  </span>
                                </div>
                              )}
                            </div>
                            <ArrowRight className="h-6 w-6 text-brandaccent group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-paragraph text-xl text-foreground/60">
                  No services available at the moment.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-secondary py-24">
        <div className="max-w-[100rem] mx-auto px-8 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-secondary-foreground mb-6">
              Need a Custom Service?
            </h2>
            <p className="font-paragraph text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contact us for special requests or bulk orders. We're here to help with all your pressing needs.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-foreground text-primary-foreground hover:bg-foreground/90 font-paragraph text-lg px-12 py-6 h-auto">
                Get In Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
