import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const portfolioItems = {
    photos: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1599875140968-b4e3c63d6cd2',
        alt: 'Luxury property with pool',
        filename: 'luxury-estate-001.jpg'
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1635111031688-9b13c0125d12',
        alt: 'California home in trees',
        filename: 'california-home-002.jpg'
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1635111057505-3b7dcc2b72fb',
        alt: 'Wooded property aerial',
        filename: 'wooded-estate-003.jpg'
      },
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1635111082117-7110a59d1032',
        alt: 'Large white estate',
        filename: 'white-estate-004.jpg'
      },
      {
        id: 5,
        url: 'https://images.unsplash.com/photo-1668883738061-e46019b0b9fe',
        alt: 'Commercial building aerial',
        filename: 'commercial-building-005.jpg'
      },
      {
        id: 6,
        url: 'https://images.unsplash.com/photo-1640620882713-1e3cbf1e9807',
        alt: 'Agricultural fields',
        filename: 'agricultural-006.jpg'
      }
    ],
    videos: [
      {
        id: 7,
        url: 'https://images.unsplash.com/photo-1617014597382-c6c007813702',
        alt: 'Snowy road aerial',
        filename: 'snowy-road-video.mp4',
        isVideo: true
      },
      {
        id: 8,
        url: 'https://images.pexels.com/photos/7937294/pexels-photo-7937294.jpeg',
        alt: 'Real estate video',
        filename: 'real-estate-tour.mp4',
        isVideo: true
      }
    ]
  };

  const handleImageClick = (item) => {
    setSelectedImage(item);
    setDialogOpen(true);
  };

  const renderGallery = (items) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
      {items.map((item, index) => (
        <motion.button
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          onClick={() => handleImageClick(item)}
          className="group rounded-lg overflow-hidden bg-muted aspect-[4/3] relative"
          data-testid={`portfolio-grid-item-${item.id}`}
        >
          <img
            src={item.url}
            alt={item.alt}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {item.isVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
              <div className="h-12 w-12 rounded-full bg-white/90 flex items-center justify-center">
                <svg className="h-6 w-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </motion.button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen" data-testid="portfolio-page">
      <Header />

      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.18em] text-xs text-foreground/60 mb-2">Our Work</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Portfolio</h1>
            <p className="text-base text-foreground/70 max-w-2xl mx-auto">
              Explore our collection of aerial photography and videography projects.
            </p>
          </div>

          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="photos" data-testid="portfolio-filter-photos-tab">
                Photos
              </TabsTrigger>
              <TabsTrigger value="videos" data-testid="portfolio-filter-videos-tab">
                Videos
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos" data-testid="portfolio-photos-grid">
              {renderGallery(portfolioItems.photos)}
            </TabsContent>

            <TabsContent value="videos" data-testid="portfolio-videos-grid">
              {renderGallery(portfolioItems.videos)}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-[1000px] p-0">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
              <div className="p-4 flex items-center justify-between border-t">
                <div className="text-sm">
                  <p className="font-medium">{selectedImage.filename}</p>
                  <p className="text-muted-foreground">High resolution available</p>
                </div>
                <Button
                  size="sm"
                  variant="default"
                  asChild
                  data-testid="lightbox-download-button"
                >
                  <a href={selectedImage.url} download={selectedImage.filename}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Portfolio;