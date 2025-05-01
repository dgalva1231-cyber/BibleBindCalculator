import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";

export default function FoldoverSettings() {
  const { state, updateSetting } = useCalculator();
  
  const handlePresetClick = (value: number) => {
    updateSetting('foldoverPercentage', value);
  };
  
  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-3">Foldover</h3>
      <p className="text-sm text-gray-600 mb-4">Inner leather foldover amount</p>
      
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="foldoverPercentage" className="text-sm font-medium text-leather-dark">
            Foldover Percentage (of yapp)
          </label>
          <span className="text-leather-primary font-medium">
            {state.settings.foldoverPercentage}%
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
          onChange={(e) => updateSetting('foldoverPercentage', parseInt(e.target.value))}
          className="w-full mb-2"
        />
        
        <div className="flex gap-2 mt-3">
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.foldoverPercentage === 25 ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handlePresetClick(25)}
          >
            {state.units === 'inches' ? '¼' : '6.35mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.foldoverPercentage === 37.5 ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handlePresetClick(37.5)}
          >
            {state.units === 'inches' ? '⅜' : '9.53mm'}
          </button>
          <button 
            className={`hover:bg-leather-secondary text-leather-dark py-1 px-3 rounded text-sm font-medium ${
              state.settings.foldoverPercentage === 50 ? 'bg-leather-secondary' : 'bg-leather-light'
            }`}
            onClick={() => handlePresetClick(50)}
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
