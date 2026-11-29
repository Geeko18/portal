import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import { AdminRoute } from "@/components/admin/AdminRoute";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Index from "./pages/Index.tsx";
const AboutPage = lazy(() => import("./pages/AboutPage.tsx"));
const BlogPage = lazy(() => import("./pages/BlogPage.tsx"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage.tsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage.tsx"));
const ExtensionsPage = lazy(() => import("./pages/ExtensionsPage.tsx"));
const HairLossPage = lazy(() => import("./pages/HairLossPage.tsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.tsx"));
const AcademyPage = lazy(() => import("./pages/AcademyPage.tsx"));
const CourseDetailPage = lazy(() => import("./pages/CourseDetailPage.tsx"));
const ShopPage = lazy(() => import("./pages/ShopPage.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const ClientPortalPage = lazy(() => import("./pages/ClientPortalPage.tsx"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin.tsx"));
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout.tsx"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard.tsx"));
const AdminCourses = lazy(() => import("./pages/admin/AdminCourses.tsx"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts.tsx"));
const AdminContent = lazy(() => import("./pages/admin/AdminContent.tsx"));
const AdminWaitlist = lazy(() => import("./pages/admin/AdminWaitlist.tsx"));
const AdminMedia = lazy(() => import("./pages/admin/AdminMedia.tsx"));
const AdminMessages = lazy(() => import("./pages/admin/AdminMessages.tsx"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics.tsx"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings.tsx"));
const AdminBookings = lazy(() => import("./pages/admin/AdminBookings.tsx"));
const AdminBlog = lazy(() => import("./pages/admin/AdminBlog.tsx"));
const AdminForms = lazy(() => import("./pages/admin/AdminForms.tsx"));
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { CMSProvider } from "@/contexts/CMSContext";
import { VisualCMSBar } from "@/components/cms/VisualCMSBar";
import { VisualSidebar } from "@/components/cms/VisualSidebar";
import { MessengerChat } from "@/components/MessengerChat";
import { NotificationManager } from "@/components/admin/NotificationManager";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <CustomCursor />
        <SmoothScroll />
        <AdminAuthProvider>
          <CMSProvider>
            <VisualCMSBar />
            <VisualSidebar />
            <MessengerChat />
            <NotificationManager />
            <ErrorBoundary>
              <Suspense fallback={<div className="min-h-screen bg-background" />}>
              <Routes>
              {/* Public routes */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/extensions" element={<ExtensionsPage />} />
            <Route path="/hair-loss" element={<HairLossPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/academy/:courseId" element={<CourseDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/portal" element={<ClientPortalPage />} />

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="content" element={<AdminContent />} />
              <Route path="waitlist" element={<AdminWaitlist />} />
              <Route path="media" element={<AdminMedia />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="blog" element={<AdminBlog />} />
              <Route path="forms" element={<AdminForms />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
          </CMSProvider>
        </AdminAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
