import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Camera, Video, Plane, Map, Sparkles, Edit, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Camera,
      title: 'Aerial Photography',
      description: 'Professional high-resolution aerial photography for real estate, events, and commercial projects.',
      features: [
        'Up to 48MP resolution',
        'RAW + JPEG formats',
        'Multiple angles and perspectives',
        'Professional color correction',
        'Fast 24-48hr turnaround'
      ],
      pricing: 'Starting at $299'
    },
    {
      icon: Video,
      title: '4K Video Production',
      description: 'Cinematic aerial video footage with professional editing and color grading.',
      features: [
        '4K 60fps video',
        'Smooth gimbal stabilization',
        'Professional editing',
        'Licensed music options',
        'Multiple export formats'
      ],
      pricing: 'Starting at $499'
    },
    {
      icon: Plane,
      title: 'FPV Drone Footage',
      description: 'Dynamic first-person view shots for immersive and engaging content.',
      features: [
        'High-speed dynamic shots',
        'Indoor and outdoor capability',
        'Unique perspectives',
        'Action and event coverage',
        'Real-time HD transmission'
      ],
      pricing: 'Starting at $599'
    },
    {
      icon: Map,
      title: '3D Mapping & Orthomosaic',
      description: 'Precise aerial mapping and 3D models for construction, surveying, and analysis.',
      features: [
        'High-accuracy surveys',
        'Orthomosaic maps',
        '3D terrain models',
        'Volume calculations',
        'Progress documentation'
      ],
      pricing: 'Custom pricing'
    },
    {
      icon: Sparkles,
      title: 'Luma 3D Captures',
      description: 'Interactive 3D scans viewable from any angle using cutting-edge Luma technology.',
      features: [
        'Interactive 3D models',
        'Web-embeddable',
        '360° viewing',
        'High detail capture',
        'VR compatible'
      ],
      pricing: 'Starting at $399'
    },
    {
      icon: Edit,
      title: 'Post-Production',
      description: 'Professional editing, color grading, and enhancement of all deliverables.',
      features: [
        'Advanced color grading',
        'HDR processing',
        'Object removal',
        'Sky replacement',
        'Custom enhancements'
      ],
      pricing: 'Starting at $149'
    }
  ];

  return (
    <div className="min-h-screen" data-testid="services-page">
      <Header />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[hsl(40,45%,92%)] to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="uppercase tracking-[0.18em] text-xs text-foreground/60 mb-2">What We Offer</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Services</h1>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            Comprehensive drone photography and videography solutions tailored to your specific needs. From real estate marketing to commercial projects, we deliver stunning aerial perspectives.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`service-card-${index}`}
                >
                  <Card className="group relative overflow-hidden rounded-xl border bg-card hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <CardHeader>
                      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                      </div>
                      <CardDescription className="text-sm text-foreground/70">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <ul className="space-y-2 mb-6 flex-1">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-foreground/70">
                            <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t">
                        <Badge variant="secondary" className="mb-4">{service.pricing}</Badge>
                        <Button
                          className="w-full"
                          variant="outline"
                          onClick={() => navigate('/contact')}
                          data-testid={`service-request-quote-button-${index}`}
                        >
                          Request Quote
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-[hsl(40,45%,92%)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-base text-foreground/70 max-w-2xl mx-auto mb-8">
            Contact us today to discuss your project and receive a custom quote tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/contact')} data-testid="cta-contact-button">
              Contact Us
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/portfolio')} data-testid="cta-portfolio-button">
              View Portfolio
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;