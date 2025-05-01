import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";

export default function FoldoverSettings() {
  const { state, updateSetting } = useCalculator();
  
  // Handle preset buttons for fixed foldover amounts
  const handleFixedPresetClick = (value: number) => {
    // Set the exact foldover value and enable fixed mode
    updateSetting('fixedFoldoverValue', value);
    updateSetting('useFixedFoldover', true);
    
    // Update the percentage slider for visual feedback
    // For example, if we're setting 1/4", show 25% on the slider
    if (value === 0.25) updateSetting('foldoverPercentage', 25);
    else if (value === 0.375) updateSetting('foldoverPercentage', 37.5);
    else if (value === 0.5) updateSetting('foldoverPercentage', 50);
  };
  
  // Handle percentage slider changes
  const handlePercentageChange = (value: number) => {
    updateSetting('foldoverPercentage', value);
    // When manually adjusting percentage, switch to percentage mode
    updateSetting('useFixedFoldover', false);
  };
  
  // Check if the fixed preset is active
  const isFixedPresetActive = (value: number) => {
    return state.settings.useFixedFoldover && state.settings.fixedFoldoverValue === value;
  };
  
  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-3">Foldover</h3>
      <p className="text-sm text-gray-600 mb-4">Inner leather foldover amount</p>
      
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="foldoverPercentage" className="text-sm font-medium text-leather-dark">
            {state.settings.useFixedFoldover ? 'Fixed Foldover' : 'Foldover Percentage (of yapp)'}
          </label>
          <span className="text-leather-primary font-medium">
            {state.settings.useFixedFoldover ? 
              formatValue(state.settings.fixedFoldoverValue, state.units) : 
              `${state.settings.foldoverPercentage}%`}
          </span>
        </div>
        
        <input 
          type="range" 
          id="foldoverPercentage" 
          name="foldoverPercentage" 
          min="0" 
          max="100" 
          step="1" 
          value={state.settings.foldoverPercentage}
          onChange={(e) => handlePercentageChange(parseInt(e.target.value))}
          className="w-full mb-2"
        />
        
        <div className="flex gap-2 mt-3">
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              isFixedPresetActive(0.25) ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handleFixedPresetClick(0.25)}
          >
            {state.units === 'inches' ? '¼' : '6.35mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              isFixedPresetActive(0.375) ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handleFixedPresetClick(0.375)}
          >
            {state.units === 'inches' ? '⅜' : '9.53mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              isFixedPresetActive(0.5) ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handleFixedPresetClick(0.5)}
          >
            {state.units === 'inches' ? '½' : '12.7mm'}
          </button>
        </div>
      </div>
      
      <div className="bg-leather-light bg-opacity-20 rounded-md p-3 mt-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-leather-dark">Calculated Foldover:</span>
          <span className="font-medium text-leather-primary">
            {formatValue(state.calculated.foldover, state.units)}
          </span>
        </div>
      </div>
    </div>
  );
}
