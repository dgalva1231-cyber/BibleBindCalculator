import Header from "@/components/Header";
import UnitToggle from "@/components/UnitToggle";
import BibleMeasurements from "@/components/BibleMeasurements";
import YappSettings from "@/components/YappSettings";
import FoldoverSettings from "@/components/FoldoverSettings";
import AdditionalOptions from "@/components/AdditionalOptions";
import RaisedHubs from "@/components/RaisedHubs";
import Results from "@/components/Results";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-leather-cream font-sans min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Header />
        
        {/* Main Card Container */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-leather-light">
          <UnitToggle />
          
          <div className="p-5">
            <BibleMeasurements />
            <YappSettings />
            <FoldoverSettings />
            <AdditionalOptions />
            <RaisedHubs />
            <Results />
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
}
