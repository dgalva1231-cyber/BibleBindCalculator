import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";

export default function CornerRadiusDisplay() {
  const { state } = useCalculator();
  const { cornerRadius } = state.calculated;
  
  return (
    <div className="mb-6 mt-4 p-4 rounded-md border border-leather-light bg-leather-light bg-opacity-10">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-2">Corner Socket Radius</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-leather-dark">Cover Corner Radius:</span>
            <div className="flex flex-col items-end">
              <span className="font-medium text-leather-primary">
                {cornerRadius.cover.tool} tool
              </span>
              <span className="text-xs text-gray-600">
                {cornerRadius.cover.value.toFixed(1)}mm (calculated)
              </span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-leather-dark">Liner Corner Radius:</span>
            <div className="flex flex-col items-end">
              <span className="font-medium text-leather-primary">
                {cornerRadius.liner.tool} tool
              </span>
              <span className="text-xs text-gray-600">
                {cornerRadius.liner.value.toFixed(1)}mm (calculated)
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-xs bg-gray-50 p-2 rounded text-gray-700 italic">
          <p>Corner radius calculation is based on the foldover size:</p>
          <p>• Cover radius = (Foldover × 1.5) + 2.5mm</p>
          <p>• Liner radius = (Foldover × 1.2) + 1.25mm</p>
          <p className="mt-1">Tool selection uses the following rounding rules:</p>
          <p>• If between two tool sizes, round UP for cover, DOWN for liner</p>
          <p>• Otherwise, use the closest available tool size</p>
        </div>
      </div>
    </div>
  );
}