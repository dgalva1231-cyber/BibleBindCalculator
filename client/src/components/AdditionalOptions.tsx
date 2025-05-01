import { useCalculator } from "@/hooks/useCalculator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatValue } from "@/lib/utils/calculator";

export default function AdditionalOptions() {
  const { state, updateSetting } = useCalculator();

  // Hinge allowance values from 1/32" to 1/4" in 1/32" increments
  const hingeAllowanceOptions = [
    { value: 0.03125, label: "1/32″" },
    { value: 0.0625, label: "1/16″" },
    { value: 0.09375, label: "3/32″" },
    { value: 0.125, label: "1/8″" },
    { value: 0.15625, label: "5/32″" },
    { value: 0.1875, label: "3/16″" },
    { value: 0.21875, label: "7/32″" },
    { value: 0.25, label: "1/4″" }
  ];
  
  const handleHingeAllowanceChange = (value: string) => {
    const numericValue = parseFloat(value);
    updateSetting('hingeAllowanceValue', numericValue);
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
                  value={state.settings.hingeAllowanceValue.toString()}
                  onValueChange={handleHingeAllowanceChange}
                  disabled={!state.settings.hingeAllowance}
                >
                  <SelectTrigger className="w-24">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {hingeAllowanceOptions.map(option => (
                      <SelectItem key={option.label} value={option.value.toString()}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {state.units === 'millimeters' && (
                  <span className="text-xs text-gray-500">
                    ({formatValue(state.settings.hingeAllowanceValue, state.units)})
                  </span>
                )}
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
            <span className="text-xs text-gray-500 ml-1">(adds 1/8" to each side for all measurements)</span>
          </label>
        </div>
      </div>
    </div>
  );
}
