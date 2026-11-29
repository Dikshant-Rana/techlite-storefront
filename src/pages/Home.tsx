import { useState, useEffect } from 'react';
import { ArrowRight, Download, Cpu, PhoneCall, Quote, ChevronLeft, ChevronRight, ChevronDown, Search, FileText, CheckCircle2, Wrench, Phone, Camera, Monitor, Briefcase, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
// 1. IMPORT YOUR DATA HERE
import { servicesData } from '../data/servicesData';
import SEO from "../components/SEO";
import { EmployeeMarquee } from '../components/EmployeeMarquee';



//2. Imported home and about images
import techliteInterior from "../assets/image/techlite_interior.webp";
import collageImg from "../assets/image/collagenew.webp";

//3. Imported team images
import sushil from "../assets/image/sushil.jpg";
import sajaan from "../assets/image/sajaan.jpg";
import paurakhi from "../assets/image/paurakh.jpg";
import rupak from "../assets/image/rupak1.jpg";
import kushal from "../assets/image/kushal.jpg";
import manik from "../assets/image/manik.jpg";
import ashish from "../assets/image/ashish.jpg";
import bibek from "../assets/image/bibek.jpg";


// 4. IMPORT BRAND LOGOS
import DellLogo from '../assets/brands/dell.svg';
import HpLogo from '../assets/brands/hp.svg';
import TapoLogo from '../assets/brands/tapo.webp';
import BrotherLogo from '../assets/brands/brother.svg';
import AsusLogo from '../assets/brands/asus.svg';
import AcerLogo from '../assets/brands/acer.svg';
import CanonLogo from '../assets/brands/canon.svg';
import EpsonLogo from '../assets/brands/epson.svg';
import TpLinkLogo from '../assets/brands/tplink.svg';
import Dlink from '../assets/brands/d-link.svg';
import Lblink from '../assets/brands/lb-link.png';
import Alhua from '../assets/brands/alhua.svg';
import Ezviz from '../assets/brands/ezviz.png';

//5. Imported Testimonial images
import pooja from "../assets/image/pooja_gurung.jpg";
import rachana from "../assets/image/rachana_ghising.jpg";
import rajesh from "../assets/image/rajesh_shrestha.jpg";
import ganesh from "../assets/image/ganesh_kumar.jpg";

//6. Imported products images
import AP from "../assets/image/AP.jpg";
import Laptop from "../assets/image/laptop.jpg";
import Desktop from "../assets/image/desktop.jpg";
import Printer from "../assets/image/brother.jpg";
import Cctv from "../assets/image/dahua_cctv.jpg";
import Peripheral from "../assets/image/computer.jpg";



interface BrandLogo {
  name: string;
  glowClass: string;
  logo: string;
  heightClass: string;
}


export default function Home() {

  // 3. DOWNLOAD CATEGORIES (Refactored Teaser Data)
  const downloadCategories = [
    {
      icon: <Camera className="w-5 h-5 text-[#066291] group-hover:text-[#066291] transition-colors duration-300" />,
      title: "CCTV Software",
      desc: "Software for viewing and managing your CCTV cameras."
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#066291] group-hover:text-[#066291] transition-colors duration-300" />,
      title: "Device Drivers",
      desc: "Drivers that help your computer recognize printers, scanners, cameras, and other devices."
    },
    {
      icon: <Wrench className="w-5 h-5 text-[#066291] group-hover:text-[#066291] transition-colors duration-300" />,
      title: "Windows Utilities",
      desc: "Useful tools to maintain, troubleshoot, and improve your Windows computer."
    },
    {
      icon: <Monitor className="w-5 h-5 text-[#066291] group-hover:text-[#066291] transition-colors duration-300" />,
      title: "Popular Software",
      desc: "Download commonly used applications such as AnyDesk, Adobe Photoshop, Google Chrome, VLC Media Player, TeamViewer, WinRAR, and more."
    },
    {
      icon: <Briefcase className="w-5 h-5 text-[#066291] group-hover:text-[#066291] transition-colors duration-300" />,
      title: "Microsoft Office Packages",
      desc: "Microsoft Office applications for work, school, and everyday productivity."
    }
  ];
  const brands: BrandLogo[] = [
    {
      name: 'Dell',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,103,184,0.4)]',
      logo: DellLogo,
      heightClass: 'h-15'
    },
    {
      name: 'HP',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,150,214,0.4)]',
      logo: HpLogo,
      heightClass: 'h-20'
    },
    {
      name: 'Tapo',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(225,0,15,0.3)]',
      logo: TapoLogo,
      heightClass: 'h-14'
    },
    {
      name: 'Brother',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,103,184,0.4)]',
      logo: BrotherLogo,
      heightClass: 'h-8'
    },
    {
      name: 'ASUS',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,103,184,0.4)]',
      logo: AsusLogo,
      heightClass: 'h-6'
    },
    {
      name: 'Acer',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(131,184,26,0.4)]',
      logo: AcerLogo,
      heightClass: 'h-6'
    },
    {
      name: 'Canon',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(204,0,0,0.4)]',
      logo: CanonLogo,
      heightClass: 'h-6'
    },
    {
      name: 'Epson',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,51,153,0.4)]',
      logo: EpsonLogo,
      heightClass: 'h-6'
    },
    {
      name: 'TP-Link',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(32,181,190,0.4)]',
      logo: TpLinkLogo,
      heightClass: 'h-20'
    },
    {
      name: 'Dlink',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,113,197,0.4)]',
      logo: Dlink,
      heightClass: 'h-8'
    },
    {
      name: 'Lblink',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(237,28,36,0.4)]',
      logo: Lblink,
      heightClass: 'h-40'
    },
    {
      name: 'Alhua',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(255,5,5,0.4)]',
      logo: Alhua,
      heightClass: 'h-8'
    },
    {
      name: 'Ezviz',
      glowClass: 'group-hover:drop-shadow-[0_0_15px_rgba(0,176,240,0.4)]',
      logo: Ezviz,
      heightClass: 'h-35'
    }
  ];
  const serviceQuickLinks = [
    "Laptop & Computer Repair",
    "Printer Repair & Maintenance",
    "CCTV Installation & Servicing",
    "Hardware & SSD Upgrades",
    "Router Setup & Networking",
    "Custom PC Building",
    "Data Recovery & Software",
    "IT & Tech Products",
    "Drivers & Downloads"
  ];

  const homeFaqs = [
    {
      question: "Where can I get reliable computer and laptop repair in Hetauda?",
      answer: "You can visit TechLite Groups at School Road, Hetauda-4. We diagnose and repair laptops and desktops from Dell, HP, Lenovo, Acer, Asus, and Apple—including screen replacements, battery and keyboard fixes, fan servicing, and motherboard troubleshooting."
    },
    {
      question: "Do you provide CCTV camera installation and maintenance in Hetauda?",
      answer: "Yes, we install high-definition CCTV camera systems for homes, shops, offices, and warehouses across Hetauda and Makwanpur. Every setup includes night-vision cameras, DVR/NVR recorders, clean cabling, and mobile app configuration for remote viewing."
    },
    {
      question: "Can you help speed up my slow computer or laptop?",
      answer: "Yes. Upgrading to a Solid-State Drive (SSD) and adding RAM can make most older laptops and desktops dramatically faster. We clone your existing system and files safely with zero data loss, and standard upgrades are usually completed the same day."
    },
    {
      question: "What networking and router setup services do you offer in Hetauda?",
      answer: "We handle complete home and office networking, including Wi-Fi router setup, range extenders, structured LAN cabling, and mesh systems to eliminate dead zones in multi-story homes and offices."
    },
    {
      question: "Do your technicians visit on-site for office IT support?",
      answer: "Yes. Our technicians provide on-site visits across Hetauda and nearby areas for office networks, CCTV cabling, printer maintenance, and multi-computer setups."
    }
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const testimonials = [
    {
      quote: "Techlite Group installed our entire CCTV system across three floors. The work was clean, professional, and completed on schedule. Their team is knowledgeable and explains everything clearly.",
      author: "Ganesh Kumar Shrestha",
      company: "Shrestha Trading Company",
      img: ganesh
    },
    {
      quote: "We hired Techlite to set up our new corporate network. They handled the structured cabling, router configuration, and firewalls perfectly. Our internet speed and stability have never been better.",
      author: "Pooja Karki",
      company: "Himalayan Tech Solutions",
      img: pooja
    },
    {
      quote: "Their laptop repair service is highly recommended. My computer was running extremely slow, and their technician diagnosed the issue, upgraded the SSD, and cleared malware within a few hours.",
      author: "Rajesh Shrestha",
      company: "Freelance Designer",
      img: rajesh
    },
    {
      quote: "Techlite has been managing our office printer maintenance for over a year. Their response time is exceptional, and they always use genuine parts. Highly professional customer service. The Staff are friedly too.",
      author: "Rachana Ghising",
      company: "Apex Business Hub",
      img: rachana
    }
  ];

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prevIdx) => (prevIdx + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prevIdx) => (prevIdx - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prevIdx) => (prevIdx + 1) % testimonials.length);
  };

  // Duplicate brands for a seamless marquee effect
  const extendedBrands = [...brands, ...brands, ...brands, ...brands, ...brands];

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://techlite.com.np/#website",
        "url": "https://techlite.com.np/",
        "name": "TechLite Groups",
        "description": "Computer Repair, CCTV Installation & IT Services in Hetauda",
        "publisher": { "@id": "https://techlite.com.np/#organization" }
      },
      {
        "@type": ["LocalBusiness", "ComputerStore"],
        "@id": "https://techlite.com.np/#localbusiness",
        "name": "TechLite Groups",
        "alternateName": ["Techlite Groups Hetauda", "Techlite IT Services"],
        "image": "https://techlite.com.np/og-image.png",
        "logo": "https://techlite.com.np/favicon.png",
        "telephone": "+977 9801944800",
        "email": "techlitegroups@gmail.com",
        "url": "https://techlite.com.np/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "School Road, Hetauda-4",
          "addressLocality": "Hetauda",
          "addressRegion": "Makwanpur",
          "postalCode": "44107",
          "addressCountry": "NP"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 27.428608,
          "longitude": 85.032705
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "19:00"
          }
        ],
        "priceRange": "$$",
        "areaServed": [
          {
            "@type": "AdministrativeArea",
            "name": "Hetauda"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Makwanpur"
          }
        ],
        "sameAs": [
          "https://www.facebook.com/techlitegroups",
          "https://www.instagram.com/techlitegroups/",
          "https://www.tiktok.com/@techlitegroups"
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://techlite.com.np/#organization",
        "name": "TechLite Groups",
        "url": "https://techlite.com.np/",
        "logo": "https://techlite.com.np/favicon.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+977-9801944800",
          "contactType": "customer service",
          "areaServed": "NP",
          "availableLanguage": ["en", "ne"]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://techlite.com.np/#faq",
        "mainEntity": homeFaqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <SEO
        title="TechLite Groups | Computer Repair, CCTV & IT Services in Hetauda"
        description="TechLite Groups is Hetauda's trusted IT service center for computer & laptop repair, CCTV installation, router networking, printer service, and data recovery."
        url="https://techlite.com.np/"
        schema={homeSchema}
      />
      <div className="font-sans text-slate-900">

        <section className="homepage-hero relative w-screen bg-white overflow-hidden pt-30 pb-15 flex items-center ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] bg-[size:40px_40px] bg-[linear-gradient(to_right,rgba(226,232,240,0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.4)_1px,transparent_1px)] border-b border-slate-200/80">

          {/* Decorative Ambient Soft Radial Glow Vectors */}
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-sky-100/40 rounded-full blur-3xl pointer-events-none animate-pulse duration-[6000ms]" />
          <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] bg-slate-100/50 rounded-full blur-3xl pointer-events-none" />

          <div className="content-container w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center relative z-10">

            {/* LEFT SUB-ROW: ENGAGING VALUE PROP ENGINE */}
            <div className="lg:col-span-6 flex flex-col items-start text-left ">

              {/* Context Badge Pill */}
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-sky-50 border border-sky-100 mb-3 transition-colors duration-200">
                <span className="text-[#066291] text-xs">★</span>
                <span className="text-xs font-semibold text-slate-700 tracking-wide">
                  Serving Businesses, Organizations, Schools &amp; Homes
                </span>
              </div>

              {/* Typography Header Structural Stack */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-4">
                Reliable{' '}
                <span className="text-[#066291]">
                  Tech Repair,
                  <br className="hidden lg:inline" /> CCTV &amp; IT
                </span>{' '}
                Support
              </h1>

              {/* Paragraph Block */}
              <p className="text-[15px] sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-md sm:max-w-lg lg:max-w-[520px] mb-6 text-pretty">
                Trusted CCTV installations, fast computer &amp; printer repairs, and reliable networking backed by genuine hardware and local support.
              </p>
              {/* 1. EXACT THREE-BUTTON CTA CONFIGURATION MATRIX (From Screenshot 2026-06-26 114649.png) */}
              <div className="flex flex-wrap items-center gap-4 w-full mb-6">
                <Link
                  to="/services"
                  className="group bg-[#066291] hover:bg-[#0a74a7] text-white px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all duration-200 ease-in-out shadow-md shadow-[#066291]/10 hover:shadow-lg hover:shadow-[#066291]/20 hover:scale-[1.0]"
                >
                  Our Services <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-in-out group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/downloads"
                  className="border border-[#066291] bg-transparent text-[#066291] px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all duration-200 ease-in-out hover:bg-[#066291] hover:text-white hover:shadow-[0_0_0_4px_rgba(6,98,145,0.08)] hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4 text-current" /> Downloads
                </Link>

                <a
                  href="tel:9801944800"
                  className="border border-[#066291] bg-transparent text-[#066291] px-5 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all duration-200 ease-in-out hover:bg-[#066291] hover:text-white hover:shadow-[0_0_0_4px_rgba(6,98,145,0.08)] hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-current" /> Call Us
                </a>
              </div>

              {/* 2. CORE SERVICES FLEX TAG CLOUD (Internal Links with Keywords) */}
              <div className="flex flex-wrap gap-2.5 w-full pb-2 border-b border-slate-100">
                {serviceQuickLinks.map((label) => (
                  <a
                    key={label}
                    href="#home-services"
                    className="service-tag-link inline-flex items-center gap-2 bg-white border border-slate-200/80 px-4 py-2 rounded-full shadow-sm shadow-slate-100/40 hover:border-[#066291] transition-all"
                  >
                    <ArrowRight className="w-4 h-4 text-[#066291] shrink-0" />
                    <span className="text-xs font-semibold text-slate-700">{label}</span>
                  </a>
                ))}
              </div>

            </div>

            {/* RIGHT SUB-ROW: FLOATING HARNESS LAYERED HUDS */}
            <div className="lg:col-span-6 relative w-full min-h-0 lg:min-h-[450px] flex items-center justify-center mt-4 lg:mt-0 lg:translate-y-5 order-1 lg:order-2">
              {/* Primary collage image container */}
              <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50 relative z-20 group">
                <img
                  src={collageImg}
                  alt="TechLite Groups IT, Computer Repair and CCTV Installation"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors duration-300 pointer-events-none" />
              </div>


            </div>

          </div>
        </section>
        <section className="py-16 w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] overflow-hidden border-b border-slate-200/80 select-none">

          {/* Structural Headers */}
          <div className="content-container text-center space-y-3 mb-12">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              Trusted Technology Brands
            </span>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Brands We Partner With
            </h2>
            <p className="text-slate-500 text- leading-relaxed max-w-2xl mx-auto font-normal">
              We sell, install, and support genuine hardware from trusted global technology brands.
            </p>
          </div>

          {/* Infinite scrolling slider frame structure */}
          <div className="relative w-full overflow-hidden flex items-center mask-faded-edges">

            {/* Continuous animation loop wrapper */}
            <div className="flex gap-20 items-center whitespace-nowrap animate-marquee-continuous w-max py-4">
              {extendedBrands.map((brand, idx) => (
                <div
                  key={idx}
                  className="group flex items-center justify-center min-w-[130px] transition-all duration-300 transform hover:scale-105"
                >
                  {/* Grayscale filter toggles smoothly to full color upon mouse entry */}
                  <div className={`relative z-10 opacity-50 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300 ${brand.glowClass}`}>
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className={`${brand.heightClass} w-auto object-contain`}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
        {/* 2. WHO WE ARE SECTION */}
        <section className="w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] border-b border-slate-200/80 py-16">
          <div className="content-container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Image Box */}
            <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-100 h-[400px]">
              <img
                src={techliteInterior}
                alt="TechLite IT Service Center and Hardware Lab"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-[#066291] uppercase">Who We Are</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Experience You Can Rely On</h2>
              <div className="space-y-3 text-slate-600 text-base leading-relaxed">
                <p>
                  Techlite Groups is a professional technology and IT solutions provider specializing in reliable, fast, and secure tech repair, CCTV installation, and IT support. We provide customized technical services and genuine hardware designed to help businesses, organizations, schools, and homes keep their systems running smoothly and safely.
                </p>
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-[#066291] hover:text-[#044e74] transition-colors pt-2">
                Read More<ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 3. SERVICES SECTION */}
        <section id="home-services" className="w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] border-b border-slate-200/80 py-16 scroll-mt-24">
          <div className="content-container space-y-8">
            {/* Header Layout */}
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-b border-transparent pb-2">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#066291]">What We Offer</span>
                <h2 className="text-3xl font-bold tracking-tight mt-1 md:text-4xl">Repairs, Upgrades &amp; Installations</h2>
                <p className="text-slate-500 text-base leading-relaxed max-w-2xl mt-2">
                  Explore our core services—from computer repairs and hardware upgrades to CCTV surveillance and network cabling—tailored for both home and business needs.
                </p>
              </div>
            </div>

            {/* Card Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicesData.map((svc) => (
                <div key={svc.id} className="border border-slate-200 bg-white p-6 rounded shadow-sm hover:shadow-md transition flex flex-col">

                  {/* Category & Title */}
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{svc.category}</span>
                  <Link to={`/services/${svc.slug}`} className="hover:text-[#066291] transition-colors">
                    <h3 className="text-xl font-semibold text-slate-900 mt-1 mb-4">{svc.title}</h3>
                  </Link>

                  {/* Image Frame */}
                  <Link to={`/services/${svc.slug}`} className="w-full h-44 bg-slate-100 mb-4 overflow-hidden border border-slate-100 block group">
                    <img src={svc.imageUrl} alt={svc.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </Link>

                  {/* Description */}
                  <p className="text-base text-slate-600 leading-relaxed flex-grow">
                    {svc.desc}
                  </p>

                  {/* Tags + Learn More Button */}
                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {svc.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-slate-100 text-slate-500 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#066291] hover:text-[#044e74] transition-colors"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* 4. DOWNLOAD CENTER SECTION */}
        <section className="bg-slate-50/40 py-20 border-b border-slate-200/80 w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)]">
          <div className="content-container space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-[10px] font-bold tracking-widest text-[#066291] uppercase">Download Center</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Software &amp; Driver Library</h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Access verified drivers, utilities, and essential software to keep your computers, printers, and CCTV systems running smoothly.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {downloadCategories.map((cat, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-[#066291]/5 hover:-translate-y-1 hover:border-[#066291]/30 transition-all duration-300 flex flex-col justify-between overflow-hidden w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] min-h-[220px]"
                >
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent group-hover:bg-[#066291] transition-colors duration-300" />

                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center group-hover:bg-slate-950 transition-all duration-300">
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#066291] transition-colors duration-300">{cat.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-normal">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-4">
              <Link to="/downloads" className="inline-flex items-center gap-2 bg-[#066291] hover:bg-[#044e74] text-white font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all duration-200 shadow-md shadow-[#066291]/10 hover:shadow-lg hover:shadow-[#066291]/20 transform hover:-translate-y-0.5">
                Browse Download Center <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. REPLICATED TECHNOLOGY PRODUCTS GRID FROM SCREENSHOT */}
        <section className="w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] border-b border-slate-200/80 py-16">
          <div className="content-container space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10px] font-bold text-[#066291] uppercase tracking-wider">Shop With Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Products &amp; Hardware</h2>
              <p className="text-slate-500 text-base leading-relaxed">
                Genuine hardware and accessories from leading brands, backed by official warranty support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Laptops", desc: "Dell, Lenovo, Asus, Acer", img: Laptop },
                { title: "Desktop Computers", desc: "Custom builds & branded Dell PCs", img: Desktop },
                { title: "Printers", desc: " Brother, Canon, Epson, Pantum", img: Printer },
                { title: "CCTV Systems", desc: "Dahua, Imou, Tapo, Hikvision", img: Cctv },
                { title: "Networking Equipment", desc: "Routers, switches, Access Points, cables", img: AP },
                { title: "Computer Accessories", desc: "Keyboard, Mouse, Monitor, speakers", img: Peripheral }
              ].map((prod, idx) => (
                <div key={idx} className="relative group aspect-[4/3] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <img src={prod.img} alt={prod.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                    <h3 className="text-base font-bold tracking-tight mb-0.5">{prod.title}</h3>
                    <p className="text-xs text-slate-300 font-normal">{prod.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-4">
              <Link to="/products" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-[#066291] text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all duration-200 shadow-md">
                View All Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* NEW SECTION A: REPLICATED HOW WE WORK PIPELINE */}
        <section className="bg-slate-50/50 py-20 border-b border-slate-200/80 w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)]">
          <div className="content-container space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">

              <span className="text-[10px] font-bold text-[#066291] uppercase tracking-wider">Our Process</span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight ">How We Work</h2>
              <p className="text-slate-500 text-base leading-relaxed">
                A clear, transparent process so you know exactly what to expect.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8 relative">
              {[
                { num: "01", icon: <PhoneCall className="w-5 h-5" />, title: "Contact Us", desc: "Reach out by phone, email, or walk into our office. Tell us your issue and we'll schedule a visit or pickup." },
                { num: "02", icon: <Search className="w-5 h-5" />, title: "Device Inspection", desc: "Our technicians perform a thorough diagnostic to identify the root cause of the problem." },
                { num: "03", icon: <FileText className="w-5 h-5" />, title: "Solution & Quotation", desc: "We provide a clear, transparent quote before beginning any repair or installation work." },
                { num: "04", icon: <Wrench className="w-5 h-5" />, title: "Repair or Installation", desc: "Work begins using genuine parts and professional tools. You'll be updated throughout the process." },
                { num: "05", icon: <CheckCircle2 className="w-5 h-5" />, title: "Testing & Delivery", desc: "We rigorously test before handover. Your device is returned working perfectly, with a service warranty." }
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-4 group relative">
                  <div className="w-14 h-14 rounded-full border-2 border-sky-100 bg-white flex items-center justify-center text-[#066291] shadow-sm relative group-hover:border-[#066291] transition-colors duration-300">
                    {step.icon}
                    <span className="absolute -bottom-1.5 right-0 bg-white border border-slate-100 text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center text-slate-400 shadow-sm">
                      {step.num}
                    </span>
                  </div>
                  <div className="space-y-1.5 px-2">
                    <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-normal">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEW SECTION B: REPLICATED MEET OUR EXPERTS TEAM MATRIX */}
        <section className="w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] border-b border-slate-200/80 py-16">
          <div className="content-container space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">

              <span className="text-[10px] font-bold text-[#066291] uppercase tracking-wider">Our Experts</span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Meet Our Technical Team</h2>
              <p className="text-slate-500 text-base leading-relaxed">
                Skilled, certified technicians dedicated to delivering exceptional service.
              </p>
            </div>

            <EmployeeMarquee>
              {[
                {
                  name: "Sushil Gautam",
                  role: "Head Technician",
                  experience: "10+ Years",
                  img: sushil,
                  tags: [
                    "Router Installation",
                    "Network Troubleshooting",
                    "CCTV Installation",
                    "Access Point Installation",
                    "Access Point Setup",
                    "Network Switch Setup",
                    "On-Site Support"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/sushil.gautam.731",
                    insta: "https://www.instagram.com/sushil3899/",
                    whatsapp: "https://wa.me/9779845290944"
                  }
                },
                {
                  name: "Saajan Rai",
                  role: "Technician",
                  experience: "10+ Years",
                  img: sajaan,
                  tags: [
                    "CCTV Installation",
                    "Access Point Installation",
                    "Router Installation",
                    "Network Wiring",
                    "Access Point Setup",
                    "Network Switch Setup",
                    "On-Site Support"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/saajan.rai.7798",
                    insta: "#",
                    whatsapp: "https://wa.me/9779821280031"
                  }
                },
                {
                  name: "Bibek Rai",
                  role: "Technician",
                  experience: "10+ Years",
                  img: bibek,
                  tags: [
                    "CCTV Installation",
                    "Access Point Installation",
                    "Router Installation",
                    "Network Wiring",
                    "Access Point Setup",
                    "Network Switch Setup",
                    "On-Site Support"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/raee.tmg",
                    insta: "https://www.instagram.com/b_bibek_raii10/",
                    whatsapp: "https://wa.me/9779801944804"
                  }
                },
                {
                  name: "Ashish Gautam",
                  role: "Printer Repair Technician",
                  experience: "2+ Years",
                  img: ashish,
                  tags: [
                    "Printer Repair",
                    "Printer Setup",
                    "Printer Maintenance",
                    "Ink & Toner Replacement",
                    "Printer Network Setup",
                    "On-Site Support",
                    "Printer Parts"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/asisa.gautama.942751",
                    insta: "https://www.instagram.com/aashish_gautam_7/",
                    whatsapp: "https://wa.me/9779802499727"
                  }
                },
                {
                  name: "Paurakh Subedi",
                  role: "Printer Repair Technician",
                  experience: "2+ Years",
                  img: paurakhi,
                  imgPosition: "object-[center_40%]",
                  tags: [
                    "Ink & Toner Replacement",
                    "Printer Maintenance",
                    "Printer Setup",
                    "Printer Repair",
                    "Printer Network Setup",
                    "On-Site Support",
                    "Printer Parts"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/paurakh.subedi.3",
                    insta: "https://www.instagram.com/paurakh.subedi/",
                    whatsapp: "https://wa.me/9779706238009"
                  }
                },
                {
                  name: "Rupak Rai",
                  role: "Computer Service Technician",
                  experience: "2+ Years",
                  img: rupak,
                  tags: [
                    "Laptop Repair",
                    "Desktop Repair",
                    "PC Building",
                    "Hardware Upgrades",
                    "Office Software Installation",
                    "Operating System Installation",
                    "Driver Installation",
                    "Data Recovery"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/rupaka.ra.i.926983",
                    insta: "https://www.instagram.com/putet_98/",
                    whatsapp: "https://wa.me/9779801982808"
                  }
                },
                {
                  name: "Manik Neupane",
                  role: "Head Accountant",
                  experience: "8+ Years",
                  img: manik,
                  tags: [
                    "Accounting",
                    "Financial Management",
                    "Budgeting",
                    "Financial Reports",
                    "Business Operations",
                    "Bookkeeping"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/Manikneupane7",
                    insta: "https://www.instagram.com/zero_manik_07/",
                    whatsapp: "https://wa.me/9779801944803"
                  }
                },
                {
                  name: "Kushal Gautam",
                  role: "Assistant Accountant",
                  experience: "2+ Years",
                  img: kushal,
                  tags: [
                    "Bookkeeping",
                    "Financial Records",
                    "Transaction Records",
                    "Financial Reports",
                    "Administrative Support"
                  ],
                  socials: {
                    fb: "https://www.facebook.com/gautam.kushal.16",
                    insta: "https://www.instagram.com/gautam.kushal.16/",
                    whatsapp: "https://wa.me/9779742559021"
                  }
                }
              ].map((member, idx) => (
                <div key={idx} className="h-full bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between text-left">
                  <div>
                    {/* Profile Picture Frame with Experience Badge Overlay */}
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img src={member.img} alt={member.name} loading="lazy" decoding="async" className={`w-full h-full object-cover ${member.imgPosition || 'object-top'}`} />
                      <div className="absolute top-3 right-3 bg-[#066291] text-white font-mono font-bold text-[8px] px-2 py-0.5 rounded-md shadow-sm">
                        {member.experience}
                      </div>
                    </div>

                    {/* Meta Matrix Descriptions */}
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 mb-0.5">{member.name}</h3>
                        <p className="text-[11px] font-semibold text-[#066291] uppercase tracking-wider">{member.role}</p>
                      </div>

                      {/* Skills Grid Tags */}
                      <div className="flex flex-wrap gap-1">
                        {member.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="whitespace-nowrap text-[10px] bg-slate-50 text-slate-600 font-medium px-2 py-0.5 rounded-md border border-slate-100">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Social Footnote Anchors */}
                  <div className="px-4 pb-4 pt-2 border-t border-slate-50 flex items-center gap-2.5 text-slate-400">
                    <a href={member.socials.fb} target="_blank" rel="noopener noreferrer" className="hover:text-[#066291] transition-colors"><FaFacebook className="w-4 h-4" /></a>
                    <a href={member.socials.insta} target="_blank" rel="noopener noreferrer" className="hover:text-[#066291] transition-colors"><FaInstagram className="w-4 h-4" /></a>
                    <a href={member.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#066291] transition-colors"><FaWhatsapp className="w-4 h-4" /></a>
                  </div>
                </div>
              ))}
            </EmployeeMarquee>
          </div>
        </section>




        {/* NEW SECTION D: REPLICATED TESTIMONIAL VIEWPORT CAROUSEL */}
        <section className="bg-slate-50/50 py-16 border-b border-slate-200/80 w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)]">
          <div className="content-container space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">

              <span className="text-[10px] font-bold text-[#066291] uppercase tracking-wider">Customers Feedback</span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Client Feedback</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Hear from clients who rely on Techlite Groups for their computers, networks, and security systems.
              </p>
            </div>

            {/* Testimonial Card Frame Structure */}
            <div className="max-w-3xl mx-auto flex flex-col items-center space-y-8">
              <div key={activeTestimonialIdx} className="bg-white border border-slate-100 rounded-3xl  md: p-8 shadow-sm relative w-full text-left animate-in fade-in duration-500">
                {/* Quote Decorative Markings */}
                <Quote className="absolute top-8 right-8 w-10 h-10 text-sky-100 rotate-180" />

                {/* Star Rating Strip */}
                <div className="flex gap-0.5 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-lg">★</span>)}
                </div>

                {/* Central Review Paragraph */}
                <p className="text-slate-700 text-sm md:text-base font-normal leading-relaxed mb-8">
                  "{testimonials[activeTestimonialIdx].quote}"
                </p>

                {/* Author Row Profile Vector */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={testimonials[activeTestimonialIdx].img} alt={testimonials[activeTestimonialIdx].author} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{testimonials[activeTestimonialIdx].author}</h4>
                    <p className="text-[11px] font-medium text-[#066291]">{testimonials[activeTestimonialIdx].company}</p>
                  </div>
                </div>
              </div>

              {/* Slider Control Nodes Block */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#066291] hover:border-[#066291] transition-all duration-200 shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Carousel Indicator Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTestimonialIdx(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${activeTestimonialIdx === idx ? 'w-6 bg-[#066291]' : 'w-1.5 bg-slate-200 hover:bg-slate-300'
                        }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#066291] hover:border-[#066291] transition-all duration-200 shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5.5. FREQUENTLY ASKED QUESTIONS */}
        <section className="py-16 border-b border-slate-200/80 w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)]">
          <div className="content-container space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">

              <span className="text-[10px] font-bold text-[#066291] uppercase tracking-wider">FAQ'S</span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Quick answers to common questions about our repair services, CCTV setups, networking, and support.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-sm hover:border-[#066291]/30"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:text-[#066291] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm md:text-base flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-[#066291] shrink-0" />
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#066291]" : "text-slate-400"
                          }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. CALL TO ACTION BANNER */}
        <section className="content-container py-10">
          <div className="bg-[#0f172a] rounded-2xl p-7 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">

            <div className="relative z-10 space-y-6 max-w-xl text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Need Expert Tech Support?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Our technicians are ready to help with urgent repairs, scheduled maintenance, or new installations. Get in touch for fast, reliable support.
              </p>
              <div className="flex flex-wrap gap-2 pt-3">
                <a href="tel:9801944800" className="bg-[#066291] hover:bg-[#044e74] text-white font-semibold text-sm px-6 py-4 rounded-full transition-all duration-200 transform hover:-translate-y-0.5 shadow-sm shadow-[#066291]/15">
                  Call Us
                </a>
                <Link to="/services" className="bg-transparent border border-slate-500 hover:border-slate-300 text-white font-semibold text-sm px-6 py-4 rounded-full transition-colors">
                  Our Services
                </Link>
              </div>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none flex items-center justify-center overflow-hidden">
              <Wrench className="w-96 h-96 text-white rotate-45 transform translate-x-12" />
            </div>
          </div>
        </section>





      </div>
    </>
  );
}