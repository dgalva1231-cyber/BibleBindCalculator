import { useCalculator } from "@/hooks/useCalculator";

export default function UnitToggle() {
  const { state, setUnits } = useCalculator();
  
  return (
    <div className="bg-leather-primary text-white p-4 flex justify-between items-center">
      <h2 className="text-xl font-serif">Measurements</h2>
      <div className="flex items-center bg-leather-dark rounded-md">
        <button 
          onClick={() => setUnits('inches')}
          className={`px-3 py-1 rounded-l-md ${state.units === 'inches' ? 'bg-leather-accent text-leather-dark font-medium' : ''}`}
        >
          Inches
        </button>
        <button 
          onClick={() => setUnits('millimeters')}
          className={`px-3 py-1 rounded-r-md ${state.units === 'millimeters' ? 'bg-leather-accent text-leather-dark font-medium' : ''}`}
        >
          Millimeters
        </button>
      </div>
    </div>
  );
}
