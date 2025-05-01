import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";
import { useEffect, useState } from "react";

export default function YappSettings() {
  const { state, updateSetting } = useCalculator();
  // Maximum yapp percentage (spine thickness can only be used once)
  const [maxYappPercentage, setMaxYappPercentage] = useState(100);
  
  // Calculate the maximum reasonable yapp percentage
  useEffect(() => {
    // You don't want yapp to be larger than 50% of bible width
    const maxYappFromWidth = (state.measurements.bibleWidth / 2) / state.measurements.spineThickness * 100;
    setMaxYappPercentage(Math.min(100, Math.floor(maxYappFromWidth)));
  }, [state.measurements.bibleWidth, state.measurements.spineThickness]);
  
  // Convert fractional inch preset to equivalent mm value if needed
  const handlePresetClick = (value: number) => {
    // Ensure preset doesn't exceed max
    const capped = Math.min(value, maxYappPercentage);
    updateSetting('yappPercentage', capped);
  };
  
  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-3">Yapp</h3>
      <p className="text-sm text-gray-600 mb-4">Overhang beyond the text block</p>
      
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="yappPercentage" className="text-sm font-medium text-leather-dark">
            Yapp Percentage (of spine)
          </label>
          <span className="text-leather-primary font-medium">
            {state.settings.yappPercentage}%
          </span>
        </div>
        
        <input 
          type="range" 
          id="yappPercentage" 
          name="yappPercentage" 
          min="0" 
          max={maxYappPercentage} 
          step="1" 
          value={state.settings.yappPercentage} 
          onChange={(e) => updateSetting('yappPercentage', parseInt(e.target.value))}
          className="w-full mb-2"
        />
        
        <div className="flex gap-2 mt-3">
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.yappPercentage === 25 ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handlePresetClick(25)}
            disabled={maxYappPercentage < 25}
          >
            {state.units === 'inches' ? '¼' : '6.35mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.yappPercentage === 37.5 ? 'bg-leather-secondary' : 'bg-leather-light'
            } ${maxYappPercentage < 37.5 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => handlePresetClick(37.5)}
            disabled={maxYappPercentage < 37.5}
          >
            {state.units === 'inches' ? '⅜' : '9.53mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.yappPercentage === 50 ? 'bg-leather-secondary' : 'bg-leather-light'
            } ${maxYappPercentage < 50 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => handlePresetClick(50)}
            disabled={maxYappPercentage < 50}
          >
            {state.units === 'inches' ? '½' : '12.7mm'}
          </button>
        </div>
      </div>
      
      <div className="bg-leather-light bg-opacity-20 rounded-md p-3 mt-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-leather-dark">Calculated Yapp:</span>
          <span className="font-medium text-leather-primary">
            {formatValue(state.calculated.yapp, state.units)}
          </span>
        </div>
      </div>
    </div>
  );
}
