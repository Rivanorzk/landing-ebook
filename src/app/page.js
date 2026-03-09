import Navbar from "@/components/landingpage/Navbar";
import Hero from "@/components/landingpage/Hero";
import Features from "@/components/landingpage/Features";
import TrendingBooks from "@/components/landingpage/TrendingBooks";
import Testimonials from "@/components/landingpage/Testimonials";
import Pricing from "@/components/landingpage/Pricing";
import Footer from "@/components/landingpage/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <TrendingBooks />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}