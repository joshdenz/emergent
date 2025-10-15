{
  "meta": {
    "app_type": "Drone photography business website with public marketing pages and a secure client portal",
    "audience": ["real estate agents", "event planners", "construction/commercial marketing teams"],
    "key_tasks": [
      "View portfolio by category (photos/videos)",
      "Understand services & pricing tiers",
      "Submit contact/quote requests",
      "Clients log in to view/download galleries, track project status, leave notes",
      "Admin creates client accounts (no self-registration)"
    ],
    "success_actions": ["contact form submission", "quote request", "client download completed", "note/feedback left"]
  },

  "brand_attributes": {
    "personality": ["precision", "professional", "aerial perspective", "trustworthy", "cinematic"],
    "tone": "Confident, minimal copy, image-first. Avoid gimmicks – let the work lead."
  },

  "color_system": {
    "description": "Oceanic tech with grounded neutrals; optimized for aerial media contrast.",
    "semantic_tokens_hsl": {
      "--background": "210 33% 98%",
      "--foreground": "220 15% 15%",
      "--card": "0 0% 100%",
      "--card-foreground": "222 20% 14%",
      "--muted": "220 12% 95%",
      "--muted-foreground": "220 9% 40%",
      "--primary": "194 65% 36%", 
      "--primary-foreground": "0 0% 100%",
      "--secondary": "186 56% 36%", 
      "--secondary-foreground": "0 0% 100%",
      "--accent": "35 66% 86%", 
      "--accent-foreground": "220 18% 22%",
      "--ring": "194 65% 36%",
      "--border": "220 11% 88%",
      "--input": "220 11% 88%",
      "--destructive": "3 75% 54%",
      "--destructive-foreground": "0 0% 100%",
      "--elevated": "0 0% 100%",
      "--elevated-foreground": "220 15% 15%",
      "--brand-navy": "221 41% 12%",
      "--brand-slate": "221 22% 20%",
      "--brand-sky": "197 71% 73%",
      "--brand-teal": "175 59% 49%",
      "--brand-sand": "40 45% 92%",
      "--radius": "0.6rem"
    },
    "charts": {
      "--chart-1": "197 71% 53%",
      "--chart-2": "175 59% 49%",
      "--chart-3": "210 30% 30%",
      "--chart-4": "40 85% 60%",
      "--chart-5": "3 75% 54%"
    },
    "dark_mode_overrides": {
      "--background": "221 41% 8%",
      "--foreground": "0 0% 96%",
      "--card": "221 41% 10%",
      "--card-foreground": "0 0% 98%",
      "--muted": "221 22% 16%",
      "--muted-foreground": "214 12% 72%",
      "--primary": "197 71% 58%",
      "--secondary": "175 59% 52%",
      "--accent": "210 24% 18%",
      "--accent-foreground": "0 0% 100%",
      "--border": "221 22% 22%",
      "--input": "221 22% 22%",
      "--ring": "197 71% 58%"
    },
    "gradient_presets": {
      "hero_mist": ["hsl(221 41% 12%)", "hsl(197 71% 73%)", "hsl(40 45% 92%)"],
      "section_glow": ["hsl(221 41% 12%)", "hsl(186 56% 36%)", "hsl(197 71% 58%)"]
    },
    "usage": {
      "primary": "Buttons, links, focus rings.",
      "secondary": "Accents, filters, toggles.",
      "accent": "Light panels, chips, subtle hero tint.",
      "navy_slate": "Footers, portal shell, media overlays for white text.",
      "sand": "Section separators and background contrast."
    },
    "gradient_rules": {
      "allowed": "Section backgrounds (hero, separators) and decorative overlays only. Keep gradients under 20% of viewport.",
      "prohibited": [
        "Dark/saturated purple-pink, blue-purple, red-pink, green-blue stacks",
        "Gradients on small UI elements (<100px)",
        "Text-heavy content backgrounds"
      ],
      "enforcement": "If any gradient impacts readability or exceeds 20% viewport, fallback to solid brand colors."
    }
  },

  "typography": {
    "pairing": {
      "display_heading": "Space Grotesk (700)",
      "marketing_serif_accent": "Playfair Display (600) for pull quotes and large H1 on public pages only",
      "body": "Inter (400/500)",
      "mono_meta": "Source Code Pro for small tech labels (optional)"
    },
    "import": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&family=Space+Grotesk:wght@500;700&display=swap\" rel=\"stylesheet\">",
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
      "h2": "text-base md:text-lg font-semibold tracking-tight text-foreground/90",
      "body": "text-base md:text-base text-foreground/80",
      "small": "text-sm text-foreground/70",
      "eyebrow": "uppercase tracking-[0.18em] text-xs text-foreground/60"
    },
    "usage_notes": [
      "Use Space Grotesk for headings across the portal for consistency.",
      "On public homepage hero, optionally set Playfair Display for H1 only to add premium editorial flair.",
      "Keep line-length 60–72ch; increase letter-spacing on all-caps labels."
    ]
  },

  "grid_and_spacing": {
    "container": "max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8",
    "columns": {
      "public": "grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-6",
      "portal": "grid grid-cols-1 md:grid-cols-12 gap-5"
    },
    "gallery": {
      "masonry_like": "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3",
      "thumb": "rounded-lg overflow-hidden bg-muted aspect-[4/3]"
    },
    "spacing_scale": "Use 8px base with 2x–3x comfortable spacing. Section padding: py-16 sm:py-20 lg:py-28"
  },

  "layout": {
    "public_pages": {
      "header": {
        "structure": "Left logo, center nav (Portfolio, Services, About), right CTA 'Request a Quote'",
        "components": ["./components/ui/navigation-menu.jsx", "./components/ui/button.jsx", "./components/ui/sheet.jsx (mobile)"],
        "classes": "sticky top-0 z-50 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b"
      },
      "hero": {
        "structure": "Full-bleed aerial image/video with gradient overlay and concise headline + 2 CTAs",
        "classes": "relative isolate overflow-hidden",
        "overlay_classes": "absolute inset-0 bg-gradient-to-br from-[hsl(221,41%,12%)]/90 via-[hsl(197,71%,73%)]/15 to-[hsl(40,45%,92%)]/0",
        "content_classes": "container max-w-[1100px] py-24 sm:py-28 lg:py-36 text-white",
        "ctas": [
          {"label": "View Portfolio", "variant": "default", "data-testid": "hero-view-portfolio-button"},
          {"label": "Request a Quote", "variant": "secondary", "data-testid": "hero-request-quote-button"}
        ]
      },
      "services": {
        "structure": "3–6 cards: Aerial Photos, 4K Video, FPV, Mapping/Orthomosaic, 3D/Luma, Post-production",
        "components": ["./components/ui/card.jsx", "./components/ui/tooltip.jsx", "./components/ui/badge.jsx"],
        "card_classes": "group relative overflow-hidden rounded-xl border bg-card hover:shadow-lg transition-[box-shadow,background-color] duration-300"
      },
      "portfolio": {
        "filters": {
          "components": ["./components/ui/tabs.jsx", "./components/ui/select.jsx"],
          "notes": "Tabs for Photos / Video / FPV. Optional Select for industry (Real Estate, Events, Commercial)."
        },
        "lightbox": {
          "components": ["./components/ui/dialog.jsx", "./components/ui/carousel.jsx", "./components/ui/tooltip.jsx"],
          "notes": "Dialog contains Carousel for swipe/arrow navigation. Provide filename/resolution and Download button."
        }
      },
      "contact": {
        "structure": "Two-column on desktop: form + info (service list, coverage map, phone/email)",
        "components": ["./components/ui/form.jsx", "./components/ui/input.jsx", "./components/ui/textarea.jsx", "./components/ui/select.jsx", "./components/ui/button.jsx", "./components/ui/calendar.jsx"],
        "testids": ["contact-name-input", "contact-email-input", "contact-service-select", "contact-date-calendar", "contact-message-textarea", "contact-submit-button"]
      },
      "footer": {
        "classes": "bg-[hsl(221,41%,12%)] text-white/90",
        "notes": "No dark/saturated gradients in footer. Use solid navy with subtle top border and noise texture."
      }
    },
    "client_portal": {
      "auth": {
        "login": {
          "components": ["./components/ui/card.jsx", "./components/ui/input.jsx", "./components/ui/button.jsx", "./components/ui/checkbox.jsx"],
          "notes": "Admin-provisioned accounts only. No self-signup UI. Remember-me optional.",
          "testids": ["login-email-input", "login-password-input", "login-submit-button", "login-remember-checkbox"]
        }
      },
      "dashboard": {
        "shell": "Sidebar (Sheet on mobile) + header with avatar and notifications",
        "components": ["./components/ui/menubar.jsx", "./components/ui/badge.jsx", "./components/ui/progress.jsx", "./components/ui/tabs.jsx", "./components/ui/table.jsx", "./components/ui/sonner.jsx"],
        "sections": [
          "Stats strip: Active projects, Awaiting review, Delivered",
          "Projects grid: card per project with cover image, status badge, updated date, CTA"
        ],
        "testids": ["dashboard-stats-strip", "dashboard-project-card", "dashboard-project-status-badge"]
      },
      "project_detail": {
        "tabs": ["Photos", "Videos", "3D Luma", "Notes", "Deliverables"],
        "components": ["./components/ui/tabs.jsx", "./components/ui/progress.jsx", "./components/ui/badge.jsx", "./components/ui/dialog.jsx", "./components/ui/carousel.jsx", "./components/ui/table.jsx", "./components/ui/textarea.jsx", "./components/ui/button.jsx"],
        "notes": "Each media grid supports selection, preview (Dialog+Carousel), and downloads. Notes tab shows threaded comments.",
        "testids": [
          "project-photos-tab", "project-videos-tab", "project-3d-tab", "project-notes-tab", "project-deliverables-tab",
          "project-download-selected-button", "project-add-note-button"
        ]
      }
    }
  },

  "components": {
    "button": {
      "path": "./components/ui/button.jsx",
      "variants": {
        "primary": "bg-[hsl(194,65%,36%)] text-white hover:bg-[hsl(194,65%,30%)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(197,71%,58%)]",
        "secondary": "bg-[hsl(175,59%,49%)] text-white hover:bg-[hsl(175,59%,43%)] focus-visible:ring-2 focus-visible:ring-[hsl(175,59%,52%)]",
        "ghost": "bg-transparent hover:bg-muted text-foreground"
      },
      "sizes": {"sm": "h-9 px-4", "md": "h-11 px-5", "lg": "h-12 px-6"},
      "testid_rule": "Always add data-testid with role context, e.g., data-testid=\"hero-request-quote-button\""
    },
    "badge_status": {
      "path": "./components/ui/badge.jsx",
      "mappings": {
        "Uploaded": "bg-sky-100 text-sky-700",
        "Proofing": "bg-amber-100 text-amber-700",
        "Editing": "bg-indigo-100 text-indigo-700",
        "Ready": "bg-emerald-100 text-emerald-700"
      }
    },
    "cards": {
      "path": "./components/ui/card.jsx",
      "classes": "rounded-xl border bg-card shadow-sm hover:shadow-md transition-[box-shadow] duration-300"
    },
    "forms": {
      "inputs": "./components/ui/input.jsx",
      "textarea": "./components/ui/textarea.jsx",
      "select": "./components/ui/select.jsx",
      "checkbox": "./components/ui/checkbox.jsx",
      "form": "./components/ui/form.jsx",
      "rules": ["Visible label via ./components/ui/label.jsx", "Helper text in small muted text", "Inline error with aria-live and data-testid='form-error-message'"]
    },
    "navigation": {
      "menu": "./components/ui/navigation-menu.jsx",
      "sheet_mobile": "./components/ui/sheet.jsx"
    },
    "media_viewers": {
      "dialog": "./components/ui/dialog.jsx",
      "carousel": "./components/ui/carousel.jsx",
      "aspect_ratio": "./components/ui/aspect-ratio.jsx",
      "scroll_area": "./components/ui/scroll-area.jsx"
    },
    "feedback": {
      "toast": "./components/ui/sonner.jsx",
      "progress": "./components/ui/progress.jsx",
      "skeleton": "./components/ui/skeleton.jsx"
    },
    "data": {
      "table": "./components/ui/table.jsx",
      "tabs": "./components/ui/tabs.jsx",
      "accordion": "./components/ui/accordion.jsx",
      "pagination": "./components/ui/pagination.jsx"
    }
  },

  "micro_interactions_and_motion": {
    "principles": [
      "Purposeful, quick (150–250ms) with easing [ease-out for entrances, ease-in for exits]",
      "Never use transition: all; scope to opacity, box-shadow, colors, and transforms separately"
    ],
    "framer_motion_install": "npm i framer-motion",
    "examples": {
      "fade_stagger_grid_js": "import { motion } from 'framer-motion';\nexport function FadeStaggerGrid({ children }) {\n  return (\n    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.3}}>\n      <motion.div className=\"grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4\"\n        variants={{ show: { transition: { staggerChildren: 0.06 } } }}\n        initial=\"hidden\" animate=\"show\">\n        {children.map((el, i) => (\n          <motion.div key={i} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} />\n        ))}\n      </motion.div>\n    </motion.div>\n  );\n}",
      "parallax_hero_css": ".parallax-hero{background-attachment: fixed;background-size: cover;background-position: center;} @media (prefers-reduced-motion: reduce){.parallax-hero{background-attachment: scroll;}}",
      "button_hover_tailwind": "transition-colors duration-200 hover:translate-y-[0px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    }
  },

  "images_urls": [
    {
      "category": "hero",
      "description": "A bird's eye view of a residential area next to a body of water",
      "url": "https://images.unsplash.com/photo-1734826794896-45ac74c02cd9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMGFlcmlhbCUyMHJlYWwlMjBlc3RhdGUlMjBwcm9wZXJ0eSUyMGhvdXNlJTIwcm9vZiUyMGZyb20lMjBhYm92ZXxlbnwwfHx8fDE3NjA1Mjg5OTZ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      "category": "portfolio_sample",
      "description": "when the sun rises. aerial view of brown roof tiles",
      "url": "https://images.unsplash.com/photo-1585791728063-fd31db7ffd4a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxkcm9uZSUyMGFlcmlhbCUyMHJlYWwlMjBlc3RhdGUlMjBwcm9wZXJ0eSUyMGhvdXNlJTIwcm9vZiUyMGZyb20lMjBhYm92ZXxlbnwwfHx8fDE3NjA1Mjg5OTZ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      "category": "portfolio_sample",
      "description": "an aerial view of a house in the woods",
      "url": "https://images.unsplash.com/photo-1637780852106-551aefcaddb7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxkcm9uZSUyMGFlcmlhbCUyMHJlYWwlMjBlc3RhdGUlMjBwcm9wZXJ0eSUyMGhvdXNlJTIwcm9vZiUyMGZyb20lMjBhYm92ZXxlbnwwfHx8fDE3NjA1Mjg5OTZ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      "category": "portfolio_sample",
      "description": "Top-down drone shot of beachfront mansion on folly beach, SC.. an aerial view of a house with a swimming pool",
      "url": "https://images.unsplash.com/photo-1676828390434-6ae9782fd194?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxkcm9uZSUyMGFlcmlhbCUyMHJlYWwlMjBlc3RhdGUlMjBwcm9wZXJ0eSUyMGhvdXNlJTIwcm9vZiUyMGZyb20lMjBhYm92ZXxlbnwwfHx8fDE3NjA1Mjg5OTZ8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      "category": "dashboard_banner",
      "description": "Pexels aerial neighborhood shot for dashboard banner",
      "url": "https://images.pexels.com/photos/2377362/pexels-photo-2377362.jpeg"
    },
    {
      "category": "services_bg",
      "description": "Pexels aerial suburb homes for services section background strip",
      "url": "https://images.pexels.com/photos/5178034/pexels-photo-5178034.jpeg"
    }
  ],

  "3d_viewer": {
    "luma_embed": {
      "how": "Use iframe embed provided by Luma or any 3D viewer. Place within AspectRatio and Tabs.",
      "example_html": "<div class=\"rounded-xl overflow-hidden border\" data-testid=\"luma-embed-container\"><iframe src='https://lumalabs.ai/embed/your-model-id' title='3D View' class='w-full h-[60vh]' allow='xr-spatial-tracking; fullscreen; vr' loading='lazy'></iframe></div>",
      "fallback": "If blocked, show a poster image with a 'Open in new tab' button"
    }
  },

  "accessibility": {
    "rules": [
      "All images require meaningful alt text; decorative images use empty alt.",
      "Ensure 4.5:1 contrast for text vs. background.",
      "Keyboard navigable: Dialogs trap focus; escape closes.",
      "Focus styles use ring tokens; never remove outline without replacement.",
      "Prefers-reduced-motion respected: disable parallax and heavy motion."
    ]
  },

  "testing_data_testid": {
    "pattern": "kebab-case describing role/action e.g., 'project-download-selected-button'",
    "where": "All interactive and informational UI: buttons, links, inputs, tabs, badges, toast messages, error messages",
    "examples": [
      "nav-request-quote-button",
      "portfolio-filter-photos-tab",
      "portfolio-grid-item-<id>",
      "lightbox-download-button",
      "login-form-submit-button",
      "dashboard-project-card",
      "project-status-badge",
      "note-submit-button",
      "form-error-message"
    ]
  },

  "routes": [
    "/ (Home)",
    "/portfolio (filters via query: ?type=photos|videos&industry=real-estate|events|commercial)",
    "/services",
    "/contact",
    "/portal/login",
    "/portal/dashboard",
    "/portal/projects/:projectId"
  ],

  "libraries_install": {
    "sonner": "Already in repo as ./components/ui/sonner.jsx. Import { Toaster } from './components/ui/sonner' and place once at root.",
    "framer_motion": "npm i framer-motion",
    "recharts_optional": "npm i recharts",
    "lightbox_strategy": "Use shadcn Dialog + Carousel; no extra lib",
    "texture_noise": "CSS-based noise using background-image data-uri (provided below)",
    "maps_optional": "Use simple static map image or embed map iframe with reduced motion consideration"
  },

  "css_tokens_and_utilities": {
    "add_to_index_css": "@layer base{ :root{ --background:210 33% 98%; --foreground:220 15% 15%; --card:0 0% 100%; --card-foreground:222 20% 14%; --muted:220 12% 95%; --muted-foreground:220 9% 40%; --primary:194 65% 36%; --primary-foreground:0 0% 100%; --secondary:186 56% 36%; --secondary-foreground:0 0% 100%; --accent:35 66% 86%; --accent-foreground:220 18% 22%; --ring:194 65% 36%; --border:220 11% 88%; --input:220 11% 88%; --destructive:3 75% 54%; --destructive-foreground:0 0% 100%; --brand-navy:221 41% 12%; --brand-slate:221 22% 20%; --brand-sky:197 71% 73%; --brand-teal:175 59% 49%; --brand-sand:40 45% 92%; --radius:0.6rem; } .dark{ --background:221 41% 8%; --foreground:0 0% 96%; --card:221 41% 10%; --card-foreground:0 0% 98%; --muted:221 22% 16%; --muted-foreground:214 12% 72%; --primary:197 71% 58%; --secondary:175 59% 52%; --accent:210 24% 18%; --accent-foreground:0 0% 100%; --border:221 22% 22%; --input:221 22% 22%; --ring:197 71% 58%; }}",
    "utilities": "@layer utilities{ .container{ max-width:1150px; } .noise{ position:relative; } .noise:before{ content:''; position:absolute; inset:0; pointer-events:none; opacity:.06; background-image:url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"160\" height=\"160\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"4\" stitchTiles=\"stitch\"/></filter><rect width=\"100%\" height=\"100%\" filter=\"url(%23n)\" opacity=\"0.25\"/></svg>'); mix-blend: multiply; } .bg-hero-gradient{ background: radial-gradient(120% 120% at 0% 0%, hsl(221 41% 12%) 0%, rgba(10,15,25,.85) 35%, rgba(10,15,25,.0) 60%), linear-gradient(120deg, rgba(152,198,226,.18) 0%, rgba(46,196,182,.12) 45%, rgba(241,233,218,.0) 100%);} .elevated{ box-shadow:0 8px 30px rgba(15,23,42,0.08);} }",
    "donts": [
      "Do not set .App { text-align: center }.",
      "Never use transition: all – scope to specific properties.",
      "Never apply dark/saturated purple-pink/blue gradients."
    ]
  },

  "sample_code_scaffolds_js": {
    "HeroSection.js": "import { Button } from './components/ui/button';\nexport default function HeroSection(){\n  return (\n    <section className=\"relative parallax-hero bg-hero-gradient\">\n      <div className=\"container mx-auto px-6 py-24 lg:py-36 text-white\">\n        <p className=\"uppercase tracking-[0.18em] text-xs text-white/70\">Aerial Imaging Studio</p>\n        <h1 className=\"font-['Space Grotesk'] text-4xl sm:text-5xl lg:text-6xl max-w-3xl\">Premium Drone Photography for Real Estate & Commercial</h1>\n        <div className=\"mt-8 flex gap-3\">\n          <Button data-testid=\"hero-view-portfolio-button\">View Portfolio</Button>\n          <Button variant=\"secondary\" data-testid=\"hero-request-quote-button\">Request a Quote</Button>\n        </div>\n      </div>\n    </section>);}\n",
    "GalleryGrid.js": "import { useState } from 'react';\nimport { Dialog, DialogContent } from './components/ui/dialog';\nimport { Carousel, CarouselContent, CarouselItem } from './components/ui/carousel';\nexport function GalleryGrid({ items=[] }){\n  const [open,setOpen]=useState(false);\n  const [index,setIndex]=useState(0);\n  return (<div>\n    <div className=\"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3\">\n      {items.map((it,i)=> (\n        <button key={i} className=\"group rounded-lg overflow-hidden bg-muted aspect-[4/3]\" onClick={()=>{setIndex(i);setOpen(true);}} data-testid=\"portfolio-grid-item\">\n          <img src={it.src} alt={it.alt||'Aerial photo'} className=\"h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-200\" />\n        </button>))}\n    </div>\n    <Dialog open={open} onOpenChange={setOpen}>\n      <DialogContent className=\"max-w-[1000px]\">\n        <Carousel opts={{ startIndex:index }}>\n          <CarouselContent>\n            {items.map((it,i)=> (<CarouselItem key={i} className=\"flex items-center justify-center\">\n              <img src={it.src} alt={it.alt||'Aerial media large'} className=\"max-h-[70vh] w-auto rounded-lg\" />\n            </CarouselItem>))}\n          </CarouselContent>\n        </Carousel>\n        <div className=\"mt-4 flex justify-end\">\n          <a href={items[index]?.download||items[index]?.src} download className=\"inline-flex items-center rounded-md bg-[hsl(194,65%,36%)] text-white px-4 py-2 hover:bg-[hsl(194,65%,30%)] transition-colors\" data-testid=\"lightbox-download-button\">Download</a>\n        </div>\n      </DialogContent>\n    </Dialog>\n  </div>)}\n",
    "PortalDashboard.js": "import { Badge } from './components/ui/badge';\nimport { Card, CardHeader, CardContent, CardTitle } from './components/ui/card';\nexport default function PortalDashboard({ projects=[] }){\n  return (<div className=\"space-y-6\">\n    <div className=\"grid grid-cols-2 md:grid-cols-4 gap-4\" data-testid=\"dashboard-stats-strip\">\n      {[{k:'Active',v:3},{k:'Proofing',v:2},{k:'Delivered',v:12},{k:'Total',v:17}].map((s,i)=> (\n        <Card key={i}><CardHeader className=\"pb-2\"><CardTitle className=\"text-sm text-foreground/70\">{s.k}</CardTitle></CardHeader><CardContent className=\"text-2xl font-semibold\">{s.v}</CardContent></Card>\n      ))}\n    </div>\n    <div className=\"grid grid-cols-1 md:grid-cols-3 gap-5\">\n      {projects.map((p)=> (<Card key={p.id} data-testid=\"dashboard-project-card\">\n        <img src={p.cover} alt={p.title} className=\"aspect-[16/9] object-cover rounded-t-xl\" />\n        <CardHeader className=\"flex-row items-center justify-between\">\n          <CardTitle className=\"text-base\">{p.title}</CardTitle>\n          <Badge data-testid=\"dashboard-project-status-badge\">{p.status}</Badge>\n        </CardHeader>\n        <CardContent className=\"text-sm text-foreground/70\">Updated {p.updated}</CardContent>\n      </Card>))}\n    </div>\n  </div>)}\n",
    "ContactForm.js": "import { Button } from './components/ui/button';\nimport { Input } from './components/ui/input';\nimport { Textarea } from './components/ui/textarea';\nimport { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';\nexport default function ContactForm(){\n  return (<form className=\"space-y-4 max-w-xl\">\n    <Input placeholder=\"Name\" aria-label=\"Name\" data-testid=\"contact-name-input\"/>\n    <Input type=\"email\" placeholder=\"Email\" aria-label=\"Email\" data-testid=\"contact-email-input\"/>\n    <Select><SelectTrigger data-testid=\"contact-service-select\"><SelectValue placeholder=\"Service\"/></SelectTrigger><SelectContent>\n      <SelectItem value=\"photos\">Aerial Photos</SelectItem><SelectItem value=\"video\">4K Video</SelectItem><SelectItem value=\"fpv\">FPV</SelectItem>\n    </SelectContent></Select>\n    <Textarea rows=\"5\" placeholder=\"Project details (address, timeline)\" data-testid=\"contact-message-textarea\"/>\n    <Button type=\"submit\" data-testid=\"contact-submit-button\">Send</Button>\n  </form>) }\n"
  },

  "component_path": [
    "./components/ui/button.jsx",
    "./components/ui/card.jsx",
    "./components/ui/badge.jsx",
    "./components/ui/dialog.jsx",
    "./components/ui/carousel.jsx",
    "./components/ui/textarea.jsx",
    "./components/ui/input.jsx",
    "./components/ui/select.jsx",
    "./components/ui/sonner.jsx",
    "./components/ui/tabs.jsx",
    "./components/ui/table.jsx",
    "./components/ui/progress.jsx",
    "./components/ui/accordion.jsx",
    "./components/ui/sheet.jsx",
    "./components/ui/navigation-menu.jsx",
    "./components/ui/tooltip.jsx",
    "./components/ui/calendar.jsx"
  ],

  "instructions_to_main_agent": [
    "Update /app/frontend/src/index.css: inject provided CSS tokens and utilities under @layer base and @layer utilities (respect existing tokens order).",
    "Set up fonts via given Google Fonts link in public index.html or root layout.",
    "Build Header using navigation-menu.jsx; add Request a Quote primary button (data-testid='nav-request-quote-button').",
    "Implement HeroSection.js with gradient overlay and two CTAs.",
    "Create Portfolio page with Tabs (Photos/Videos). Use GalleryGrid.js + Dialog+Carousel for lightbox.",
    "Implement Services using Card grid; each Card includes a small icon, title, 2-line description.",
    "Create Contact page with ContactForm.js using shadcn inputs/select/textarea; add Sonner toasts on submit.",
    "Create Portal: /portal/login with Card-based form; /portal/dashboard with stats strip and project cards.",
    "Project Detail: Tabs for Photos, Videos, 3D Luma, Notes, Deliverables. In 3D tab, embed Luma as described.",
    "Admin: expose 'Create Client' form only to admin route; no public signup link anywhere.",
    "Add micro-interactions using framer-motion for gallery entrances; respect reduced motion preference.",
    "Ensure every interactive element includes a data-testid attribute following the provided pattern.",
    "Follow gradient restrictions strictly; use solid colors in content areas." 
  ]
}


<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
