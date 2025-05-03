import { useCalculator } from "@/hooks/useCalculator";
import { formatValue, INCH_TO_MM } from "@/lib/utils/calculator";

export default function FoldoverSettings() {
  const { state, updateSetting } = useCalculator();
  
  // Handle preset buttons for fixed foldover amounts
  const handleFixedPresetClick = (inchValue: number) => {
    // Use exact millimeter values with three decimal places for consistent calculations
    let value: number;
    
    if (state.units === 'millimeters') {
      if (inchValue === 0.25) value = 6.350;      // Exact 1/4" in mm
      else if (inchValue === 0.375) value = 9.525; // Exact 3/8" in mm 
      else if (inchValue === 0.5) value = 12.700;  // Exact 1/2" in mm
      else value = inchValue * INCH_TO_MM;  // Fallback for any other values
    } else {
      value = inchValue; // For inches, use the exact decimal
    }
    
    // First disable percentage mode, then set the exact value
    updateSetting('useFixedFoldover', true);
    updateSetting('fixedFoldoverValue', value);
    
    // Update the percentage slider for visual feedback
    if (inchValue === 0.25) updateSetting('foldoverPercentage', 25);
    else if (inchValue === 0.375) updateSetting('foldoverPercentage', 37.5);
    else if (inchValue === 0.5) updateSetting('foldoverPercentage', 50);
  };
  
  // Handle percentage slider changes
  const handlePercentageChange = (value: number) => {
    updateSetting('foldoverPercentage', value);
    // When manually adjusting percentage, switch to percentage mode
    updateSetting('useFixedFoldover', false);
  };
  
  // Check if the fixed preset is active based on inch value
  const isFixedPresetActive = (inchValue: number) => {
    if (!state.settings.useFixedFoldover) return false;
    
    // Get the expected value in current units with exact conversion
    let expectedValue: number;
    
    if (state.units === 'millimeters') {
      if (inchValue === 0.25) expectedValue = 6.350;      // Exact 1/4" in mm
      else if (inchValue === 0.375) expectedValue = 9.525; // Exact 3/8" in mm 
      else if (inchValue === 0.5) expectedValue = 12.700;  // Exact 1/2" in mm
      else expectedValue = inchValue * INCH_TO_MM;  // Fallback for any other values
    } else {
      expectedValue = inchValue; // For inches, use the exact decimal
    }
    
    // Allow for small rounding differences (0.01 for inches, 0.1 for mm)
    const tolerance = state.units === 'millimeters' ? 0.1 : 0.01;
    return Math.abs(state.settings.fixedFoldoverValue - expectedValue) < tolerance;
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
            {state.units === 'inches' ? '¼"' : '6.35mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              isFixedPresetActive(0.375) ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handleFixedPresetClick(0.375)}
          >
            {state.units === 'inches' ? '⅜"' : '9.525mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              isFixedPresetActive(0.5) ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handleFixedPresetClick(0.5)}
          >
            {state.units === 'inches' ? '½"' : '12.7mm'}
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
