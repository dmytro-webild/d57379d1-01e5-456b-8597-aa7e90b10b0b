"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="largeSmallSizeLargeTitles"
      background="aurora"
      cardStyle="subtle-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="BA"
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Professional Websites for Local Businesses"
          description="Ben Apostolovski builds clean, custom websites and handles all hosting, updates, and maintenance so you can focus on running your business. No technical headaches. No surprise costs."
          tag="Web Design & Hosting"
          buttons={[
            { text: "Get a Free Demo", href: "#contact" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/minimalist-composition-office-desk-with-copy-space_23-2148488703.jpg"
          imageAlt="modern clean workspace professional desk setup"
          showBlur={true}
          ariaLabel="Hero section for web design services"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Ben Apostolovski"
          description="With years of experience building clean, professional websites for local businesses, Ben combines custom design with practical hosting management. Every project is built to be easy to maintain and grow with your business."
          bulletPoints={[
            {
              title: "Custom AI-Assisted Design",              description: "Modern, clean designs tailored to your brand and audience"
            },
            {
              title: "Full Hosting & Maintenance",              description: "Secure hosting, updates, monitoring, and backups included"
            },
            {
              title: "Ongoing Support",              description: "Fast edits, quick responses, and hands-on help when you need it"
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/thinking-business-ideas_1098-14443.jpg"
          imageAlt="professional portrait businessman designer"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="About Ben Apostolovski section"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyThree
          title="Our Services"
          description="Everything you need for a professional online presence, handled with simplicity and care."
          features={[
            {
              id: "design-launch",              title: "Website Design & Launch",              tags: ["Custom Build", "Professional"],
              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-brutalism-template_52683-97143.jpg",              imageAlt: "web design mockup responsive layout"
            },
            {
              id: "hosting-maintenance",              title: "Hosting & Maintenance $99/month",              tags: ["Updates", "Monitoring"],
              imageSrc: "http://img.b2bpic.net/free-vector/online-data-protection-3-flat-banners_1284-10234.jpg",              imageAlt: "web hosting server cloud technology"
            },
            {
              id: "ongoing-support",              title: "Ongoing Support",              tags: ["Fast Edits", "24/7 Help"],
              imageSrc: "http://img.b2bpic.net/free-photo/call-center-manager-providing-guidance-intern-close-up_482257-118001.jpg",              imageAlt: "customer support team helping clients"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
          ariaLabel="Services section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Local Business Owners Say"
          description="Real feedback from businesses that trust Ben with their online presence."
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              role: "Owner",              company: "Mitchell's Retail",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg",              imageAlt: "professional woman business owner portrait"
            },
            {
              id: "2",              name: "John Garcia",              role: "Manager",              company: "Garcia's Services",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-young-businessman-with-his-arms-crossed-looking-camera_23-2148176207.jpg",              imageAlt: "male business professional portrait"
            },
            {
              id: "3",              name: "Emma Thompson",              role: "Owner",              company: "Thompson Trades",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/friendly-successful-business-woman-posing-with-arms-crossed_74855-2813.jpg",              imageAlt: "professional woman business portrait"
            },
            {
              id: "4",              name: "Michael Chen",              role: "Director",              company: "Chen's Local Business",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/confident-entrepreneur-satisfied-with-own-success_1163-5474.jpg",              imageAlt: "asian businessman professional portrait"
            }
          ]}
          kpiItems={[
            { value: "50+", label: "Local Businesses Served" },
            { value: "99.9%", label: "Uptime Guarantee" },
            { value: "24/7", label: "Support Available" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Client testimonials section"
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
          useInvertedBackground={true}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/female-patient-attending-virtual-consultation_482257-127453.jpg"
          imageAlt="business meeting consultation discussion"
          buttonText="Request Free Demo"
          ariaLabel="Contact form section"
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
                { label: "About", href: "#about" },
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
        />
      </div>
    </ThemeProvider>
  );
}