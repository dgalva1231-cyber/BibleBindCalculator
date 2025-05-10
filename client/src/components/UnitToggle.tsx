import { useCalculator } from "@/hooks/useCalculator";

export default function UnitToggle() {
  const { state, setUnits } = useCalculator();
  
  return (
    <div className="bg-leather-primary text-white p-4 flex justify-between items-center">
      <h2 className="text-xl font-serif">Measurements</h2>
      <div className="flex items-center bg-leather-dark rounded-md dark:bg-gray-900">
        <button 
          onClick={() => setUnits('inches')}
          className={`px-3 py-1 rounded-l-md ${state.units === 'inches' 
            ? 'bg-leather-accent text-leather-dark font-medium dark:bg-leather-primary dark:text-white' 
            : 'dark:text-gray-300'}`}
        >
          Inches
        </button>
        <button 
          onClick={() => setUnits('millimeters')}
          className={`px-3 py-1 rounded-r-md ${state.units === 'millimeters' 
            ? 'bg-leather-accent text-leather-dark font-medium dark:bg-leather-primary dark:text-white' 
            : 'dark:text-gray-300'}`}
        >
          Millimeters
        </button>
      </div>
    </div>
  );
}
