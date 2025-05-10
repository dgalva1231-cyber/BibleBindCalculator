import UnitToggle from "@/components/UnitToggle";
import BibleMeasurements from "@/components/BibleMeasurements";
import YappSettings from "@/components/YappSettings";
import FoldoverSettings from "@/components/FoldoverSettings";
import AdditionalOptions from "@/components/AdditionalOptions";
import RaisedHubs from "@/components/RaisedHubs";
import Results from "@/components/Results";

export default function Home() {
  return (
    <div className="bg-white dark:bg-[#2A2A2A] rounded-xl shadow-lg overflow-hidden border border-leather-light dark:border-[#3D3D3D]">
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
  );
}
