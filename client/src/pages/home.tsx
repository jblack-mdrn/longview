import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import AboutJosh from "@/components/about-josh";
import ComparisonTable from "@/components/comparison-table";
import InvestmentApproach from "@/components/investment-approach";
import OurProcess from "@/components/our-process";
import MeetPartners from "@/components/meet-partners";
import ReferralSection from "@/components/referral-section";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="font-inter text-gray-900 bg-white min-h-screen">
      <Navigation />
      <Hero />
      <AboutJosh />
      <ComparisonTable />
      <InvestmentApproach />
      <OurProcess />
      <MeetPartners />
      <ReferralSection />
      <Contact />
      <Footer />
    </div>
  );
}
