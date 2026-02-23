import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Footer from '@/components/ui/Footer';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { IroningServices } from '@/entities';
import { BaseCrudService } from '@/integrations';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<IroningServices | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadService();
  }, [id]);

  const loadService = async () => {
    if (!id) return;

    try {
      setIsLoading(true);
      const data = await BaseCrudService.getById<IroningServices>('ironingservices', id);
      setService(data);
    } catch (error) {
      console.error('Failed to load service:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="min-h-[600px]">
        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <LoadingSpinner />
          </div>
        ) : !service ? (
          <div className="max-w-[100rem] mx-auto px-8 md:px-16 py-24 text-center">
            <h2 className="font-heading text-4xl text-foreground mb-6">
              Service Not Found
            </h2>
            <p className="font-paragraph text-lg text-foreground/60 mb-8">
              The service you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/services">
              <Button className="bg-brandaccent hover:bg-brandaccent/90 text-primary-foreground">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Services
              </Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Hero Section with Image */}
            <section className="w-full">
              <div className="max-w-[100rem] mx-auto">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  {service.serviceImage && (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                      className="relative h-[400px] lg:h-[600px]"
                    >
                      <Image
                        src={service.serviceImage}
                        alt={service.serviceName || 'Service image'}
                        className="w-full h-full object-cover"
                        width={800}
                      />
                    </motion.div>
                  )}

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col justify-center px-8 md:px-16 py-16 lg:py-24 bg-foreground"
                  >
                    <Link to="/services" className="inline-flex items-center gap-2 text-brandaccent hover:text-brandaccent/80 font-paragraph mb-6">
                      <ArrowLeft className="h-5 w-5" />
                      Back to Services
                    </Link>

                    <h1 className="font-heading text-4xl md:text-6xl text-primary-foreground mb-6">
                      {service.serviceName}
                    </h1>

                    {service.description && (
                      <p className="font-paragraph text-lg text-primary-foreground/80 mb-8">
                        {service.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-8 mb-8">
                      {service.price !== undefined && (
                        <div>
                          <p className="font-paragraph text-sm text-primary-foreground/60 mb-2">
                            Price
                          </p>
                          <p className="font-heading text-4xl text-brandaccent">
                            ₹{service.price}
                          </p>
                        </div>
                      )}

                      {service.estimatedTime && (
                        <div>
                          <p className="font-paragraph text-sm text-primary-foreground/60 mb-2">
                            Estimated Time
                          </p>
                          <div className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-secondary" />
                            <span className="font-paragraph text-lg text-primary-foreground">
                              {service.estimatedTime}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <Link to="/contact">
                      <Button size="lg" className="bg-brandaccent hover:bg-brandaccent/90 text-primary-foreground font-paragraph text-lg px-12 py-6 h-auto">
                        Book This Service
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Service Benefits */}
            <section className="w-full py-24">
              <div className="max-w-[100rem] mx-auto px-8 md:px-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-12">
                    What's Included
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-xl text-foreground mb-2">
                          Professional Equipment
                        </h3>
                        <p className="font-paragraph text-base text-foreground/70">
                          State-of-the-art pressing equipment for perfect results every time.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-xl text-foreground mb-2">
                          Fabric Care
                        </h3>
                        <p className="font-paragraph text-base text-foreground/70">
                          Specialized techniques for different fabric types to prevent damage.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-xl text-foreground mb-2">
                          Quality Assurance
                        </h3>
                        <p className="font-paragraph text-base text-foreground/70">
                          Every garment is inspected to ensure it meets our high standards.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-xl text-foreground mb-2">
                          Quick Turnaround
                        </h3>
                        <p className="font-paragraph text-base text-foreground/70">
                          Fast service without compromising on quality or attention to detail.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="w-full bg-brandaccent py-24">
              <div className="max-w-[100rem] mx-auto px-8 md:px-16 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-6">
                    Ready to Get Started?
                  </h2>
                  <p className="font-paragraph text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                    Contact us today to book this service or learn more about our offerings.
                  </p>
                  <Link to="/contact">
                    <Button size="lg" className="bg-foreground text-primary-foreground hover:bg-foreground/90 font-paragraph text-lg px-12 py-6 h-auto">
                      Contact Us
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </section>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
