import { useCalculator } from "@/hooks/useCalculator";

export default function AdditionalOptions() {
  const { state, updateSetting } = useCalculator();
  
  return (
    <div className="mb-6 border-t border-leather-light pt-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-4">Additional Options</h3>
      
      <div className="space-y-3">
        {/* Hinge Allowance */}
        <div className="flex items-center">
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
            <span className="text-xs text-gray-500 ml-1">(adds 1/8" per side to width)</span>
          </label>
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
