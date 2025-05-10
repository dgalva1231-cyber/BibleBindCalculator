import { useCalculator } from "@/hooks/useCalculator";

export default function UnitToggle() {
  const { state, setUnits } = useCalculator();
  
  return (
    <div className="bg-leather-primary text-white p-4 flex justify-between items-center dark:bg-[#8B5E3C]">
      <h2 className="text-xl font-serif">Measurements</h2>
      <div className="flex items-center bg-leather-dark rounded-md dark:bg-[#1C1C1C]">
        <button 
          onClick={() => setUnits('inches')}
          className={`px-3 py-1 rounded-l-md ${state.units === 'inches' 
            ? 'bg-leather-accent text-leather-dark font-medium dark:bg-[#D1A85D] dark:text-[#1C1C1C] dark:shadow-inner' 
            : 'dark:text-[#BBA88A]'}`}
        >
          Inches
        </button>
        <button 
          onClick={() => setUnits('millimeters')}
          className={`px-3 py-1 rounded-r-md ${state.units === 'millimeters' 
            ? 'bg-leather-accent text-leather-dark font-medium dark:bg-[#D1A85D] dark:text-[#1C1C1C] dark:shadow-inner' 
            : 'dark:text-[#BBA88A]'}`}
        >
          Millimeters
        </button>
      </div>
    </div>
  );
}
