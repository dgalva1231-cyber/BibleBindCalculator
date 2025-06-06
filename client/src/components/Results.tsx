import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";
import AlignmentGuide from "./AlignmentGuide";
import CornerRadiusDisplay from "./CornerRadiusDisplay";
import CoverLayoutPreview from "./CoverLayoutPreview";
import ExportData from "./ExportData";

export default function Results() {
  const { state } = useCalculator();
  
  return (
    <div className="bg-leather-primary text-white p-4 rounded-lg mt-8">
      <h3 className="text-xl font-serif mb-4">Calculated Dimensions</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cover Dimensions */}
        <div className="bg-white text-leather-dark rounded-md p-4">
          <h4 className="text-lg font-serif font-semibold text-leather-primary mb-3">Cover Dimensions</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm">Width:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.cover.width, state.units);
                  console.log(`Raw cover width: ${state.calculated.cover.width}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Height:</span>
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
        <div className="bg-white text-leather-dark rounded-md p-4">
          <h4 className="text-lg font-serif font-semibold text-leather-primary mb-3">Liner Dimensions</h4>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm">Width:</span>
              <span className="font-medium">
                {(() => {
                  const value = formatValue(state.calculated.liner.width, state.units);
                  console.log(`Raw liner width: ${state.calculated.liner.width}, Rounded to 1/16": ${value}`);
                  return value;
                })()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Height:</span>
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Corner Radius Display */}
        <CornerRadiusDisplay />
        
        {/* Alignment Guide */}
        <div className="bg-white text-leather-dark rounded-md">
          <AlignmentGuide />
        </div>
      </div>

      {/* Cover Layout Preview */}
      <CoverLayoutPreview />
      
      {/* Export/Download Options */}
      <ExportData />
    </div>
  );
}
