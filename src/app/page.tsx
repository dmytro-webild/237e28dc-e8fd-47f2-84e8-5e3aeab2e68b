"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import MediaAbout from "@/components/sections/about/MediaAbout";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardTwentyThree from "@/components/sections/feature/FeatureCardTwentyThree";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import MetricCardTen from "@/components/sections/metrics/MetricCardTen";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Sparkles, Award, Package, CheckCircle, TrendingUp, HelpCircle, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSizeMediumTitles"
      background="none"
      cardStyle="subtle-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="NS Windoors"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Services", id: "features" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{ text: "Get Quote", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Premium Doors & Windows for Your Home"
          description="Elevate your space with our luxury doors and windows. Expert craftsmanship meets modern design—every installation guaranteed to perfection."
          background={{ variant: "radial-gradient" }}
          tag="Luxury Hardware Solutions"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Collection", href: "#products" },
            { text: "Schedule Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/african-american-young-woman-with-cup-near-window_23-2148042581.jpg"
          imageAlt="luxury modern doors windows installation"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Crafted with Excellence, Installed with Precision"
          description="Since our founding, NS Windoors has been committed to delivering premium quality doors and windows. Our expertise in materials selection, design innovation, and meticulous installation ensures that every project exceeds expectations. We combine high-quality materials with superior workmanship to create stunning architectural elements that enhance any home."
          tag="Our Story"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "Learn More About Us", href: "#contact" }]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/craftswoman-working-workshop_107420-65297.jpg"
          imageAlt="skilled craftsman installing windows door"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Premium Product Range"
          description="Discover our carefully curated selection of doors and windows, each designed to enhance aesthetics while providing superior functionality and durability."
          tag="Collection"
          tagIcon={Package}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Products", href: "#contact" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "sliding-doors",              name: "Sliding Glass Doors",              price: "Starting from INR18000",              imageSrc: "http://img.b2bpic.net/free-photo/pensive-young-woman-doing-homework-with-laptop_171337-9905.jpg",              imageAlt: "modern sliding glass doors contemporary"
            },
            {
              id: "casement-windows",              name: "Casement Windows",              price: "Starting from INR750/- sq.ft",              imageSrc: "http://img.b2bpic.net/free-photo/joyful-daughter-showing-mother-her-new-apartment_1262-18524.jpg",              imageAlt: "casement windows opening outward classic"
            },
            {
              id: "arched-doors",              name: "Custom Arched Doors",              price: "Starting from $1,800",              imageSrc: "http://img.b2bpic.net/free-photo/old-town-house-doorway_1398-186.jpg",              imageAlt: "luxury arched wooden doors entrance"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyThree
          title="Why Choose NS Windoors"
          description="We deliver more than just doors and windows—we deliver peace of mind through quality, service, and innovation."
          tag="Key Benefits"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            { id: "quality", title: "Premium Materials", tags: ["Durability", "Quality"] },
            { id: "installation", title: "Expert Installation", tags: ["Professional", "Precision"] },
            { id: "warranty", title: "Comprehensive Warranty", tags: ["Peace of Mind", "Protection"] },
            { id: "design", title: "Custom Design", tags: ["Personalized", "Architectural"] },
            { id: "service", title: "Exceptional Service", tags: ["Customer Care", "Support"] },
            { id: "value", title: "Competitive Pricing", tags: ["Value", "Transparent"] }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="NS Windoors transformed our home with beautiful, high-quality doors and windows. The installation team was professional and punctual. We couldn't be happier with the final result!"
          rating={5}
          author="Sarah Johnson"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/cheerful-woman-cooking-man_23-2147766909.jpg", alt: "satisfied customer happy home improvement" },
            { src: "http://img.b2bpic.net/free-photo/cheerful-lady-black-silk-home-suit-sits-carpet-smiles-reads-message-cellphone-attrac_197531-33656.jpg", alt: "satisfied customer smiling portrait" },
            { src: "http://img.b2bpic.net/free-photo/woman-with-juice-reading-near-window_23-2147769899.jpg", alt: "smiling customer portrait professional" },
            { src: "http://img.b2bpic.net/free-photo/brazilian-young-man-standing-brick-wall-inviting-enter-smiling-natural-with-open-hand_839833-16992.jpg", alt: "professional portrait confident customer" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTen
          title="Trusted by Homeowners"
          description="Our track record speaks for itself—delivering excellence across every project."
          tag="By The Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          metrics={[
            { id: "satisfied", title: "Satisfied Customers", subtitle: "and counting", category: "Success", value: "500+" },
            { id: "installations", title: "Installations Completed", subtitle: "with precision", category: "Excellence", value: "1,200+" },
            { id: "experience", title: "Years of Experience", subtitle: "in the industry", category: "Expertise", value: "15+" },
            { id: "quality", title: "Quality Rating", subtitle: "from customers", category: "Trust", value: "4.9/5" }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our products and services."
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          faqsAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/close-up-men-working-with-drill_23-2148751981.jpg"
          imageAlt="installation professional fitting windows door"
          mediaPosition="right"
          faqs={[
            { id: "warranty", title: "What warranty do you offer?", content: "We provide a comprehensive 10-year warranty on all our doors and windows, covering materials and workmanship. This gives you complete peace of mind with your investment." },
            { id: "installation", title: "How long does installation take?", content: "Installation typically takes 1-3 days depending on the scope of your project. Our team will provide a detailed timeline during your consultation." },
            { id: "customization", title: "Can you customize designs?", content: "Absolutely! We specialize in custom designs tailored to your home's architecture and personal style. Our design team will work with you to create the perfect solution." },
            { id: "maintenance", title: "How do I maintain my doors and windows?", content: "Our products require minimal maintenance. Simple cleaning with mild soap and water, plus occasional lubrication of hinges and tracks, will keep them looking beautiful for years." },
            { id: "pricing", title: "How do you determine pricing?", content: "Pricing is based on materials selected, customization level, and installation complexity. We provide transparent quotes after a home assessment—no hidden fees." }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Started"
          title="Ready to Transform Your Home?"
          description="Contact us today for a free consultation. Our team will assess your needs and provide a customized solution that exceeds your expectations."
          background={{ variant: "animated-grid" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email address"
          buttonText="Schedule Consultation"
          termsText="By submitting, you agree to our Privacy Policy and Terms of Service. We'll contact you within 24 hours."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="NS Windoors"
          copyrightText="© 2025 NS Windoors. All rights reserved. Premium Doors & Windows."
          socialLinks={[
            { icon: Facebook, href: "#", ariaLabel: "Facebook" },
            { icon: Instagram, href: "#", ariaLabel: "Instagram" },
            { icon: Linkedin, href: "#", ariaLabel: "LinkedIn" },
            { icon: Twitter, href: "#", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}