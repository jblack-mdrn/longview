import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import AboutJosh from "@/components/about-josh";
import InvestmentApproach from "@/components/investment-approach";
import SearchFundOverview from "@/components/search-fund-overview";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="font-inter text-gray-900 bg-white min-h-screen">
      <Navigation />
      <Hero />
      <AboutJosh />
      <InvestmentApproach />
      <SearchFundOverview />
      <Contact />
      <Footer />
    </div>
  );
}
