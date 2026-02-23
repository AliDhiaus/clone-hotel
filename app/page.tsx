import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Packages from "./components/Packages";
import Products from "./components/Products";
import HeroCinematic from "./components/HeroCinematic";
import PackagesSpesial from "./components/PackagesSpesial";
import Retreats from "./components/Retreats";
import Map from "./components/Map";
import Review from "./components/Review";
import Galery from "./components/Galery";
import Schedule from "./components/Schedule";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import GaleryPanel from "./components/GaleryPanel";
import TechVideo from "./components/TechVideo";

export default function Home() {
  return (
    <div className="space-y-20">
      <Navbar />
      <Hero />
      <Highlights />
      <Packages />
      <Products />
      <HeroCinematic />
      <PackagesSpesial />
      <Retreats />
      <TechVideo />
      <GaleryPanel />
      <Map />
      <Review />
      <Galery />
      <Schedule />
      <CallToAction />
      <Footer />
    </div>
  );
}
