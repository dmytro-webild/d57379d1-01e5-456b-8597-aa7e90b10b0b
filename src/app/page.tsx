"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { useEffect, useRef, useState } from 'react';

export default function LandingPage() {
  const navbarRef = useRef<HTMLDivElement>(null);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollYRef.current;

      if (isScrollingDown && currentScrollY > 100) {
        setIsNavbarVisible(false);
      } else {
        setIsNavbarVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="largeSmallSizeLargeTitles"
      background="none"
      cardStyle="subtle-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div
        id="nav"
        data-section="nav"
        ref={navbarRef}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          transform: isNavbarVisible ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <NavbarStyleApple
          brandName="APOSTOLOSKI "
          navItems={[
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="YOUR VISION. INTO REALITY."
          titleClassName="text-center font-bold text-black"
          description=""
          tag=""
          buttons={[
            { text: "Get a Free Demo", href: "#contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2RKEELp8pYxIhF1PBXkAWrr6z/uploaded-1773687437950-wd033vqj.jpg"
          imageAlt="modern clean workspace professional desk setup"
          showBlur={true}
          ariaLabel="Hero section for web design services"
          descriptionClassName="font-bold"
          className="font-bold"
          containerClassName="font-bold"
          textBoxClassName="font-bold"
          buttonTextClassName="font-bold"
          buttonClassName="font-bold"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyThree
          title="Services"
          description=""
          features={[
            {
              id: "design-launch",              title: "Website Design & Launch",              tags: ["Custom Build", "Professional"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2RKEELp8pYxIhF1PBXkAWrr6z/uploaded-1773687239203-lqbpzqs8.jpg",              imageAlt: "web design mockup responsive layout"
            },
            {
              id: "hosting-maintenance",              title: "Hosting & Maintenance ",              tags: ["Updates", "Monitoring"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2RKEELp8pYxIhF1PBXkAWrr6z/uploaded-1773687247690-3cpm78kx.jpg",              imageAlt: "web hosting server cloud technology"
            },
            {
              id: "ongoing-support",              title: "Ongoing Support",              tags: ["Fast Edits", "24/7 Help"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B2RKEELp8pYxIhF1PBXkAWrr6z/uploaded-1773687255573-iop3r7sn.jpg",              imageAlt: "customer support team helping clients"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Services section"
          className="font-bold"
          containerClassName="font-bold"
          textBoxTitleClassName="font-bold"
          textBoxDescriptionClassName="font-bold"
          textBoxClassName="font-bold"
          cardTitleClassName="font-bold"
          cardClassName="font-bold"
          buttonTextClassName="font-bold"
          buttonClassName="font-bold"
          textBoxButtonTextClassName="font-bold"
          textBoxButtonClassName="font-bold"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get Your Free Demo Today"
          description="Let's discuss how a professional website can help your business. Contact Ben directly."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: true },
            { name: "business", type: "text", placeholder: "Your Business Name", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your business and what you're looking for",            rows: 5,
            required: false
          }}
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/female-patient-attending-virtual-consultation_482257-127453.jpg"
          imageAlt="business meeting consultation discussion"
          buttonText="Request Free Demo"
          ariaLabel="Contact form section"
          className="font-bold"
          containerClassName="font-bold"
          titleClassName="font-bold"
          descriptionClassName="font-bold"
          buttonTextClassName="font-bold"
          buttonClassName="font-bold"
          formCardClassName="font-bold"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="BA"
          columns={[
            {
              title: "Services",              items: [
                { label: "Website Design", href: "#services" },
                { label: "Hosting & Maintenance", href: "#services" },
                { label: "Ongoing Support", href: "#services" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "Contact", href: "#contact" },
                { label: "Privacy Policy", href: "#" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Phone: (555) 123-4567", href: "tel:+15551234567" },
                { label: "Email: ben@apostolovski.com", href: "mailto:ben@apostolovski.com" },
                { label: "Local Business Support", href: "#contact" }
              ]
            }
          ]}
          copyrightText="© 2026 Ben Apostolovski. Professional websites for local businesses."
          className="font-bold"
          containerClassName="font-bold"
          cardClassName="font-bold"
          logoTextClassName="font-bold"
          columnTitleClassName="font-bold"
          columnItemClassName="font-bold"
          copyrightTextClassName="font-bold"
        />
      </div>
    </ThemeProvider>
  );
}