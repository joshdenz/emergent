import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Camera, Video, Plane, Map, Sparkles, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Camera,
      title: 'Aerial Photography',
      description: 'High-resolution aerial photos capturing stunning perspectives of properties and landscapes.'
    },
    {
      icon: Video,
      title: '4K Video Production',
      description: 'Cinematic 4K video footage with smooth stabilization and professional editing.'
    },
    {
      icon: Plane,
      title: 'FPV Drone Footage',
      description: 'Dynamic first-person view shots for immersive and engaging content.'
    },
    {
      icon: Map,
      title: '3D Mapping & Models',
      description: 'Precise orthomosaic maps and 3D models for construction and surveying.'
    },
    {
      icon: Sparkles,
      title: 'Luma 3D Captures',
      description: 'Interactive 3D scans viewable from any angle with Luma technology.'
    },
    {
      icon: Edit,
      title: 'Post-Production',
      description: 'Professional editing, color grading, and enhancement of all deliverables.'
    }
  ];

  const portfolioSamples = [
    {
      url: 'https://images.unsplash.com/photo-1599875140968-b4e3c63d6cd2',
      alt: 'Luxury property aerial view'
    },
    {
      url: 'https://images.unsplash.com/photo-1635111031688-9b13c0125d12',
      alt: 'California luxury home in trees'
    },
    {
      url: 'https://images.unsplash.com/photo-1635111057505-3b7dcc2b72fb',
      alt: 'Wooded luxury property'
    },
    {
      url: 'https://images.unsplash.com/photo-1635111082117-7110a59d1032',
      alt: 'Large estate home'
    }
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <div className="relative">
        <Header transparent={true} />
        <section
          className="relative min-h-[90vh] flex items-center overflow-hidden parallax-hero"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1668836733970-9ed7e53cd2ca?q=85&w=2000')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          data-testid="hero-section"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(221,41%,12%)]/90 via-[hsl(197,71%,73%)]/15 to-[hsl(40,45%,92%)]/0" />
          <div className="container relative mx-auto px-6 py-24 lg:py-36">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="uppercase tracking-[0.18em] text-xs text-white/70 mb-4">Aerial Imaging Studio</p>
              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mb-6 tracking-tight">
                Premium Drone Photography for Real Estate & Commercial
              </h1>
              <p className="text-lg text-white/90 max-w-2xl mb-8">
                Elevate your property marketing with stunning aerial perspectives that captivate and convert.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => navigate('/portfolio')}
                  data-testid="hero-view-portfolio-button"
                >
                  View Portfolio
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => navigate('/contact')}
                  data-testid="hero-request-quote-button"
                >
                  Request a Quote
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Services Section */}
      <section className="py-16 sm:py-20 lg:py-28 bg-background" data-testid="services-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.18em] text-xs text-foreground/60 mb-2">What We Offer</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-base text-foreground/70 max-w-2xl mx-auto">
              Comprehensive drone photography and videography solutions tailored to your needs.
            </p>
          </div>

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
                >
                  <Card className="group relative overflow-hidden rounded-xl border bg-card hover:shadow-lg transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-lg mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-sm text-foreground/70">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16 sm:py-20 lg:py-28 bg-[hsl(40,45%,92%)]" data-testid="portfolio-preview-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.18em] text-xs text-foreground/60 mb-2">Our Work</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-base text-foreground/70 max-w-2xl mx-auto">
              Explore our collection of breathtaking aerial photography and videography.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {portfolioSamples.map((sample, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer rounded-lg overflow-hidden bg-muted aspect-[4/3]"
                data-testid={`portfolio-sample-${index}`}
              >
                <img
                  src={sample.url}
                  alt={sample.alt}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={() => navigate('/portfolio')}
              data-testid="view-full-portfolio-button"
            >
              View Full Portfolio
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;