import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import GoogleServices from './components/GoogleServices';
import Home from './pages/Home';
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Printing = lazy(() => import('./pages/Printing'));
const ShopifyLanding = lazy(() => import('./pages/ShopifyLanding'));
const WebDevLanding = lazy(() => import('./pages/WebDevLanding'));
const GraphicsLanding = lazy(() => import('./pages/GraphicsLanding'));
const VideoAnimation = lazy(() => import('./pages/VideoAnimation'));
const AiServices = lazy(() => import('./pages/AiServices'));
const WordPressLanding = lazy(() => import('./pages/WordPressLanding'));
const ProjectInquiry = lazy(() => import('./pages/ProjectInquiry'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const PrintPortfolio = lazy(() => import('./pages/PrintPortfolio'));
const WebsitesForSale = lazy(() => import('./pages/WebsitesForSale'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Tools = lazy(() => import('./pages/Tools'));
const Careers = lazy(() => import('./pages/Careers'));
const Store = lazy(() => import('./pages/Store'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const PrintShop = lazy(() => import('./pages/PrintShop'));
const PrintProduct = lazy(() => import('./pages/PrintProduct'));
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminWebRegistry = lazy(() => import('./pages/admin/WebRegistry'));
const AdminTools = lazy(() => import('./pages/admin/Tools'));
const AdminPortfolio = lazy(() => import('./pages/admin/Portfolio'));
const AdminPrintPortfolio = lazy(() => import('./pages/admin/PrintPortfolio'));
const AdminServices = lazy(() => import('./pages/admin/Services'));
const AdminBlog = lazy(() => import('./pages/admin/Blog'));
const AdminReadySites = lazy(() => import('./pages/admin/ReadySites'));
const AdminStore = lazy(() => import('./pages/admin/Store'));
const AdminStoreWithEtsy = lazy(() => import('./pages/admin/StoreWithEtsy'));
const AdminOrders = lazy(() => import('./pages/admin/Orders'));
const AdminPrintShop = lazy(() => import('./pages/admin/PrintShop'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));
const AdminMessages = lazy(() => import('./pages/admin/Messages'));
const AdminCRM = lazy(() => import('./pages/admin/CRM'));
const AdminTestimonials = lazy(() => import('./pages/admin/Testimonials'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const Reviews = lazy(() => import('./pages/Reviews'));
import NotFound from './pages/NotFound';
import { HelmetProvider } from 'react-helmet-async';
import { NotificationProvider } from './components/admin/NotificationProvider';
import { SettingsProvider } from './components/SettingsProvider';
import { AuthProvider } from './components/admin/AuthProvider';
import ProtectedRoute from './components/admin/ProtectedRoute';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div key={location.pathname} className="animate-fade-in">
      {children}
    </div>
  );
};

const AppContent: React.FC = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const ContentContainer = isAdmin ? 'div' : 'main';
  return (
    <div className="flex flex-col min-h-screen">
      {!isAdmin && <Navbar />}
      <ContentContainer className="flex-grow">
        <PageWrapper>
          <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/service/:id" element={<ServiceDetail />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/our-team" element={<About />} />
            <Route path="/printing" element={<Printing />} />
            <Route path="/shopify" element={<ShopifyLanding />} />
            <Route path="/web-dev" element={<WebDevLanding />} />
            <Route path="/graphics" element={<GraphicsLanding />} />
            <Route path="/video-animation" element={<VideoAnimation />} />
            <Route path="/ai-services" element={<AiServices />} />
            <Route path="/wordpress" element={<WordPressLanding />} />
            <Route path="/inquiry" element={<ProjectInquiry />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/print-portfolio" element={<PrintPortfolio />} />
            <Route path="/print-portfolio/:slug" element={<PrintPortfolio />} />
            <Route path="/websites-for-sale" element={<WebsitesForSale />} />
            <Route path="/store" element={<Store />} />
            <Route path="/store/:id" element={<ProductDetail />} />
            <Route path="/print-shop" element={<PrintShop />} />
            <Route path="/print-shop/:groupSlug" element={<PrintProduct />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/reviews" element={<Reviews />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <NotificationProvider>
                <Outlet />
              </NotificationProvider>
            }>
              <Route index element={<AdminLogin />} />
              <Route path="login" element={<AdminLogin />} />
              
              {/* Protected Admin Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="tools" element={<AdminTools />} />
                <Route path="portfolio" element={<AdminPortfolio />} />
                <Route path="web-registry" element={<AdminWebRegistry />} />
                <Route path="print-portfolio" element={<AdminPrintPortfolio />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="blog" element={<AdminBlog />} />
                <Route path="ready-sites" element={<AdminReadySites />} />
                <Route path="store" element={<AdminStore />} />
                <Route path="store-etsy" element={<AdminStoreWithEtsy />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="print-shop" element={<AdminPrintShop />} />
                <Route path="messages" element={<AdminMessages />} />
                <Route path="crm" element={<AdminCRM />} />
                <Route path="testimonials" element={<AdminTestimonials />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </PageWrapper>
      </ContentContainer>
      {!isAdmin && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <AuthProvider>
      <Router>
        <ScrollToTop />
        <GoogleServices />
        <AppContent />
      </Router>
      </AuthProvider>
    </SettingsProvider>
  );
};

export default App;
