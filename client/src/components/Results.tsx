import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";
import CornerRadiusDisplay from "./CornerRadiusDisplay";
import ExportData from "./ExportData";

export default function Results() {
  const { state, updateSetting } = useCalculator();
  
  return (
    <div className="bg-leather-primary dark:bg-[#8B5E3C] text-white p-4 rounded-lg mt-8">
      <h3 className="text-xl font-serif mb-4">Calculated Dimensions</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cover Dimensions */}
        <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4">
          <h4 className="text-lg font-serif font-semibold text-leather-primary dark:text-[#D1A85D] mb-3">Cover Dimensions</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm dark:text-[#BBA88A]">Width:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.cover.width, state.units);
                  console.log(`Raw cover width: ${state.calculated.cover.width}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm dark:text-[#BBA88A]">Height:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.cover.height, state.units);
                  console.log(`Raw cover height: ${state.calculated.cover.height}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
          </div>
        </div>
        
        {/* Liner Dimensions */}
        <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4">
          <h4 className="text-lg font-serif font-semibold text-leather-primary dark:text-[#D1A85D] mb-3">Liner Dimensions</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm dark:text-[#BBA88A]">Width:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.liner.width, state.units);
                  console.log(`Raw liner width: ${state.calculated.liner.width}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm dark:text-[#BBA88A]">Height:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.liner.height, state.units);
                  console.log(`Raw liner height: ${state.calculated.liner.height}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Raised Hub Spacing */}
      <div className="mt-6 mb-4">
        <div className="flex items-end mb-4">
          <h4 className="text-lg font-serif">Raised Hub Spacing</h4>
          <div className="ml-auto">
            <label htmlFor="numberOfRibs" className="block text-sm font-medium mr-2">
              Number of Ribs
            </label>
            <input 
              type="number" 
              name="numberOfRibs" 
              id="numberOfRibs" 
              className="block w-20 rounded-md border-leather-light dark:border-[#3D3D3D] bg-white dark:bg-[#1C1C1C] text-leather-dark dark:text-[#F3EED9] focus:border-leather-primary focus:ring-leather-primary py-1 px-2"
              min="0" 
              value={state.settings.numberOfRibs} 
              onChange={(e) => updateSetting('numberOfRibs', parseInt(e.target.value) || 0)}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm dark:text-[#BBA88A]">Start at:</span>
                <span className="font-medium">
                  {formatValue(state.calculated.hubSpacing.start, state.units)} from top
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm dark:text-[#BBA88A]">Interval:</span>
                <span className="font-medium">
                  {formatValue(state.calculated.hubSpacing.interval, state.units)} between ribs
                </span>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4 flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm dark:text-[#BBA88A] mb-1">Total ribs:</div>
              <div className="text-3xl font-bold text-leather-primary dark:text-[#D1A85D]">
                {state.settings.numberOfRibs}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Corner Radius Display */}
      <CornerRadiusDisplay />
      
      {/* Export/Download Options */}
      <ExportData />
    </div>
  );
}
