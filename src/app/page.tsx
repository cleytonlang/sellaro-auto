import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CarListings from "@/components/CarListings";
import BrowseByType from "@/components/BrowseByType";
import FinancingCalculator from "@/components/FinancingCalculator";
import TrendingSection from "@/components/TrendingSection";
import Reviews from "@/components/Reviews";
import Brands from "@/components/Brands";
import AppCTA from "@/components/AppCTA";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import SellaroWidget from "@/components/SellaroWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <SellaroWidget />
      <Header />
      <main>
        <Hero />
        <CarListings />
        <BrowseByType />
        <FinancingCalculator />
        <TrendingSection />
        <Reviews />
        <Brands />
        <AppCTA />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
}
