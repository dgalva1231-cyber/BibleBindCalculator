import { useCalculator } from "@/hooks/useCalculator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatValue } from "@/lib/utils/calculator";

export default function AdditionalOptions() {
  const { state, updateSetting } = useCalculator();

  // Hinge allowance values from 1/32" to 1/4" in 1/32" increments with precise conversion
  const hingeAllowanceOptions = [
    { value: 0.03125, labelInch: "1/32″ (0.03125\")", labelMm: "0.794mm", exactMm: 0.79375 },
    { value: 0.0625, labelInch: "1/16″ (0.0625\")", labelMm: "1.588mm", exactMm: 1.5875 },
    { value: 0.09375, labelInch: "3/32″ (0.09375\")", labelMm: "2.381mm", exactMm: 2.38125 },
    { value: 0.125, labelInch: "1/8″ (0.125\")", labelMm: "3.175mm", exactMm: 3.175 },
    { value: 0.15625, labelInch: "5/32″ (0.15625\")", labelMm: "3.969mm", exactMm: 3.96875 },
    { value: 0.1875, labelInch: "3/16″ (0.1875\")", labelMm: "4.763mm", exactMm: 4.7625 },
    { value: 0.21875, labelInch: "7/32″ (0.21875\")", labelMm: "5.556mm", exactMm: 5.55625 },
    { value: 0.25, labelInch: "1/4″ (0.25\")", labelMm: "6.35mm", exactMm: 6.35 }
  ];
  
  // Helper function to get the closest option based on the current value
  const getClosestOptionValue = () => {
    if (state.units === 'inches') {
      // For inches, find exact match
      return state.settings.hingeAllowanceValue.toString();
    } else {
      // For millimeters, find the closest exactMm value
      const current = state.settings.hingeAllowanceValue;
      const closestOption = hingeAllowanceOptions.reduce((prev, curr) => {
        return Math.abs(curr.exactMm - current) < Math.abs(prev.exactMm - current) ? curr : prev;
      });
      return closestOption.value.toString();
    }
  };
  
  const handleHingeAllowanceChange = (value: string) => {
    // Find the selected option
    const numericValue = parseFloat(value);
    const selectedOption = hingeAllowanceOptions.find(option => option.value === numericValue);
    
    // If in millimeter mode, use the exact millimeter value instead of converting from inches
    if (state.units === 'millimeters' && selectedOption) {
      updateSetting('hingeAllowanceValue', selectedOption.exactMm);
    } else {
      // For inches or fallback, use the value as is
      updateSetting('hingeAllowanceValue', numericValue);
    }
    
    // Also enable hinge allowance if it's not already enabled
    if (!state.settings.hingeAllowance) {
      updateSetting('hingeAllowance', true);
    }
  };

  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-4">Additional Options</h3>
      
      <div className="space-y-4">
        {/* Hinge Allowance */}
        <div>
          <div className="flex items-center mb-2">
            <input 
              id="hingeAllowance" 
              name="hingeAllowance" 
              type="checkbox" 
              className="h-4 w-4 rounded border-leather-light text-leather-primary focus:ring-leather-primary"
              checked={state.settings.hingeAllowance}
              onChange={(e) => updateSetting('hingeAllowance', e.target.checked)}
            />
            <label htmlFor="hingeAllowance" className="ml-2 block text-sm text-leather-dark">
              Add Hinge Allowance
            </label>
          </div>
          
          {state.settings.hingeAllowance && (
            <div className="ml-6 mt-2">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-leather-dark">Amount:</label>
                <Select 
                  value={getClosestOptionValue()}
                  onValueChange={handleHingeAllowanceChange}
                  disabled={!state.settings.hingeAllowance}
                >
                  <SelectTrigger className="w-24">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {hingeAllowanceOptions.map(option => (
                      <SelectItem 
                        key={option.value.toString()} 
                        value={option.value.toString()}
                      >
                        {state.units === 'inches' ? option.labelInch : option.labelMm}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                

              </div>
              <p className="text-xs text-gray-500 mt-1">
                Note: This is a total amount, not per side
              </p>
            </div>
          )}
        </div>
        
        {/* Fudge Factor */}
        <div className="flex items-center">
          <input 
            id="fudgeFactor" 
            name="fudgeFactor" 
            type="checkbox" 
            className="h-4 w-4 rounded border-leather-light text-leather-primary focus:ring-leather-primary"
            checked={state.settings.fudgeFactor}
            onChange={(e) => updateSetting('fudgeFactor', e.target.checked)}
          />
          <label htmlFor="fudgeFactor" className="ml-2 block text-sm text-leather-dark">
            Add Fudge Factor
            <span className="text-xs text-gray-500 ml-1">
              {state.units === 'inches' 
                ? '(adds 1/8" (0.125") to each side for all measurements)' 
                : '(adds 3.175mm to each side for all measurements)'}
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
