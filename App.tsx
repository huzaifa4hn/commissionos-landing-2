import { ModalProvider } from "@/components/ModalContext";
import BonusModal from "@/components/BonusModal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import TrustSection from "@/components/TrustSection";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import ProductShowcase from "@/components/ProductShowcase";
import Benefits from "@/components/Benefits";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import Bonus from "@/components/Bonus";
import EmailStrategy from "@/components/EmailStrategy";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import EmailList from "@/components/EmailList";
import VIPBenefits from "@/components/VIPBenefits";
import VIPList from "@/components/VIPList";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import StickyCTA from "@/components/StickyCTA";
import BackToTop from "@/components/BackToTop";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import ContactPage from "@/components/ContactPage";
import { useHashRoute } from "@/hooks/useHashRoute";

export default function App() {
  const route = useHashRoute();

  return (
    <ModalProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white antialiased">
        {/* Global ambient background */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-slate-950" />
          <div className="absolute left-[-10%] top-[-5%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute right-[-10%] top-[20%] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute bottom-[10%] left-[30%] h-[400px] w-[400px] rounded-full bg-indigo-600/5 blur-[120px]" />
        </div>

        {route === "contact" ? (
          <ContactPage />
        ) : (
          <div className="pb-24 lg:pb-0">
            <ScrollProgress />
            <Navbar />
            <main>
              <Hero />
              <SocialProof />
              <TrustSection />
              <Features />
              <HowItWorks />
              <ProductShowcase />
              <Benefits />
              <WhoIsThisFor />
              <Bonus />
              <EmailStrategy />
              <Testimonials />
              <Pricing />
              <EmailList />
              <VIPBenefits />
              <VIPList />
              <FAQ />
              <FinalCTA />
            </main>
            <Footer />
            <StickyCTA />
            <BackToTop />
            <ExitIntentPopup />
          </div>
        )}

        <BonusModal />
      </div>
    </ModalProvider>
  );
}
