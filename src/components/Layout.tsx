import { Outlet, Link, useLocation } from 'react-router-dom';
import { House, Info, Download, Menu, X, ChevronDown, Package, Wrench, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import logoImg from '../assets/image/techlite-logo.png';
import { servicesData } from '../data/servicesData';
import Footer from './Footer';

export default function Layout() {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState<boolean>(false);
    const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState<boolean>(false);

    // Helper to check if current route uses unconstrained full-width sections
    const isHome = location.pathname === '/';
    const isAboutPage = location.pathname.startsWith('/about');
    const isServicesPage = location.pathname.startsWith('/services');
    const isProductsPage = location.pathname.startsWith('/products');
    const isDownloadsPage = location.pathname.startsWith('/downloads');
    const isContactPage = location.pathname.startsWith('/contact');
    const isFullWidth = isHome || isAboutPage || isServicesPage || isProductsPage || isDownloadsPage || isContactPage;

    const [prevPathname, setPrevPathname] = useState(location.pathname);
    if (prevPathname !== location.pathname) {
        setPrevPathname(location.pathname);
        setIsMobileMenuOpen(false);
        setIsMobileServicesOpen(false);
        setIsDesktopServicesOpen(false);
    }

    useEffect(() => {
        const handleOutsideClick = () => {
            setIsDesktopServicesOpen(false);
        };
        document.addEventListener('click', handleOutsideClick);
        return () => document.removeEventListener('click', handleOutsideClick);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/', icon: <House className="w-4 h-4" /> },
        { name: 'About Us', path: '/about', icon: <Info className="w-4 h-4" /> },
        { name: 'Products', path: '/products', icon: <Package className="w-4 h-4" /> },
        { name: 'Downloads', path: '/downloads', icon: <Download className="w-4 h-4" /> },
        { name: 'Contact Us', path: '/contact', icon: <Phone className="w-4 h-4" /> },
    ];

    const animatedUnderlineClasses = "relative flex items-center gap-1 px-1 py-1 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#066291] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100";

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-[#066291] selection:text-white overflow-x-hidden">

            {/* Sticky Header with unified content-container */}
            <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-4">
                <div className="content-container flex items-center justify-between gap-4">

                    {/* Brand / Logo Wrapper */}
                    <Link to="/" className="font-extrabold text-2xl md:text-3xl text-slate-900 tracking-tight flex items-center gap-1 group shrink-0">
                        <img
                            src={logoImg}
                            alt="Techlite Group Logo"
                            className="w-9 h-9 md:w-12 md:h-12 object-contain"
                        />
                        <div className="flex flex-col leading-none">
                            <span className="font-manrope text-lg md:text-2xl font-extrabold tracking-tight text-slate-900">
                                Techlite
                            </span>
                            <span className="font-manrope text-[#066291] text-sm md:text-lg font-bold ml-0.5 -mt-1 md:-mt-2">
                                Groups
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex flex-1 items-center justify-end gap-6 text-sm font-medium">
                        {navLinks.slice(0, 3).map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`${animatedUnderlineClasses} ${isActive
                                        ? 'text-[#066291] font-semibold after:scale-x-100'
                                        : 'text-slate-600 hover:text-[#066291]'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}

                        {/* Services Dropdown */}
                        <div className="relative group">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsDesktopServicesOpen(!isDesktopServicesOpen);
                                }}
                                className={`${animatedUnderlineClasses} ${location.pathname.includes('/services')
                                    ? 'text-[#066291] font-semibold after:scale-x-100'
                                    : 'text-slate-600 hover:text-[#066291]'
                                    } focus:outline-none cursor-pointer`}
                            >
                                Our Services
                                <ChevronDown className={`w-3 h-3 transition-transform ${isDesktopServicesOpen ? 'rotate-180' : 'group-hover:rotate-180'}`} />
                            </button>

                            <div
                                onClick={(e) => e.stopPropagation()}
                                className={`absolute top-full left-0 mt-4 w-64 bg-white border border-slate-100 rounded-xl shadow-xl transition-all duration-200 transform overflow-hidden ${isDesktopServicesOpen
                                    ? 'opacity-100 visible translate-y-0'
                                    : 'opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0'
                                    }`}
                            >
                                <div className="p-2">
                                    {servicesData.map((service) => (
                                        <Link
                                            key={service.id}
                                            to={`/services/${service.slug}`}
                                            className="block px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#066291] rounded-lg transition-colors"
                                        >
                                            <div className="font-semibold text-slate-900 mb-0.5">{service.title}</div>
                                            <div className="text-xs text-slate-500 opacity-80">{service.category}</div>
                                        </Link>
                                    ))}
                                </div>
                                <div className="bg-slate-50 p-3 border-t border-slate-100 text-center">
                                    <Link to="/services" className="text-xs font-bold text-[#066291] uppercase tracking-wider hover:opacity-80 transition-opacity">
                                        View All Services &rarr;
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/downloads"
                            className={`${animatedUnderlineClasses} ${location.pathname === '/downloads'
                                ? 'text-[#066291] font-semibold after:scale-x-100'
                                : 'text-slate-600 hover:text-[#066291]'
                                }`}
                        >
                            Downloads
                        </Link>
                    </div>

                    <div className="hidden lg:flex items-center shrink-010-10 lg:ml-10">
                        <Link
                            to="/contact"
                            className={`inline-flex items-center gap-2 rounded-full border border-[#006699] px-5 py-2.5 text-sm font-bold transition-colors ${location.pathname === '/contact'
                                ? 'bg-[#006699] text-white ring-2 ring-[#006699]/20'
                                : 'bg-transparent text-[#006699] hover:bg-[#006699] hover:text-white'
                                }`}
                        >
                            <Phone className="h-4 w-4" />
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile Menu Button Trigger */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
                        aria-label="Toggle navigation menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation Drawer */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden mt-4 pt-4 border-t border-slate-100 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200 bg-white content-container">
                        {navLinks.slice(0, 3).map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-blue-50 text-[#066291]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#066291]'}`}
                                >
                                    {link.icon}
                                    {link.name}
                                </Link>
                            );
                        })}

                        <div>
                            <button
                                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                                className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${location.pathname.includes('/services') ? 'bg-blue-50 text-[#066291]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#066291]'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <Wrench className="w-4 h-4" />
                                    Our Services
                                </div>
                                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isMobileServicesOpen && (
                                <div className="ml-11 mt-1 space-y-1 border-l-2 border-slate-100 pl-4 py-2">
                                    {servicesData.map((service) => (
                                        <Link
                                            key={service.id}
                                            to={`/services/${service.slug}`}
                                            className="block py-2 text-sm text-slate-500 hover:text-[#066291]"
                                        >
                                            {service.title}
                                        </Link>
                                    ))}
                                    <Link to="/services" className="block py-2 text-sm font-semibold text-[#066291]">
                                        View All Services
                                    </Link>
                                </div>
                            )}
                        </div>

                        {navLinks.slice(3).map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-blue-50 text-[#066291]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#066291]'}`}
                                >
                                    {link.icon}
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                )}
            </nav>

            {/* Dynamic Content Wrapper */}
            <div className={`w-full ${!isFullWidth ? 'flex-grow' : ''}`}>
                <main className={`w-full animate-in fade-in duration-300 ${!isFullWidth ? 'p-4 md:p-6 mt-16' : 'p-0'}`}>
                    <Outlet />
                </main>
            </div>

            <Footer />
        </div>
    );
}