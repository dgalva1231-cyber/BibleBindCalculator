import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";

export default function RaisedHubs() {
  const { state, updateSetting } = useCalculator();
  
  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-4">Raised Hub Spacing</h3>
      
      <div className="mb-4">
        <label htmlFor="numberOfRibs" className="block text-sm font-medium text-leather-dark mb-1">
          Number of Ribs
        </label>
        <div className="relative mt-1 rounded-md shadow-sm max-w-xs">
          <input 
            type="number" 
            name="numberOfRibs" 
            id="numberOfRibs" 
            className="block w-full rounded-md border-leather-light focus:border-leather-primary focus:ring-leather-primary py-2 px-3"
            min="0" 
            value={state.settings.numberOfRibs} 
            onChange={(e) => updateSetting('numberOfRibs', parseInt(e.target.value) || 0)}
          />
        </div>
      </div>
      
      <div className="bg-leather-light bg-opacity-20 rounded-md p-3 mt-2">
        <div className="text-sm text-leather-dark mb-2">Spacing Calculation:</div>
        <div className="font-medium text-leather-primary">
          Start at: <span id="hub-start">
            {formatValue(state.calculated.hubSpacing.start, state.units)}
          </span> from top
        </div>
        <div className="font-medium text-leather-primary">
          Interval: <span id="hub-interval">
            {formatValue(state.calculated.hubSpacing.interval, state.units)}
          </span> between ribs
        </div>
      </div>
    </div>
  );
}
