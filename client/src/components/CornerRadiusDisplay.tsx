import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";

export default function CornerRadiusDisplay() {
  const { state } = useCalculator();
  const { cornerRadius } = state.calculated;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4 mt-6">
      {/* Cover Corner Radius */}
      <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4">
        <h4 className="text-lg font-serif font-semibold text-leather-primary dark:text-[#D1A85D] mb-3">Cover Corner Radius</h4>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm dark:text-[#BBA88A]">Corner Socket Tool:</span>
            <span className="font-medium">{cornerRadius.cover.tool}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-600 dark:text-[#BBA88A]/80">
            <span>Calculated Value:</span>
            <span>{cornerRadius.cover.value.toFixed(1)}mm</span>
          </div>
        </div>
      </div>

      {/* Liner Corner Radius */}
      <div className="bg-white dark:bg-[#2A2A2A] text-leather-dark dark:text-[#F3EED9] rounded-md p-4">
        <h4 className="text-lg font-serif font-semibold text-leather-primary dark:text-[#D1A85D] mb-3">Liner Corner Radius</h4>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm dark:text-[#BBA88A]">Corner Socket Tool:</span>
            <span className="font-medium">{cornerRadius.liner.tool}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-600 dark:text-[#BBA88A]/80">
            <span>Calculated Value:</span>
            <span>{cornerRadius.liner.value.toFixed(1)}mm</span>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="md:col-span-2 text-xs bg-gray-50 dark:bg-[#1C1C1C] p-3 rounded text-gray-700 dark:text-[#BBA88A] italic">
        <p>Corner radius calculation is based on the foldover size:</p>
        <p>• Cover radius = (Foldover × 1.5) + 2.5mm</p>
        <p>• Liner radius = (Foldover × 1.2) + 1.25mm</p>
        <p className="mt-1">Tool selection uses the following rounding rules:</p>
        <p>• If between two tool sizes, round UP for cover, DOWN for liner</p>
        <p>• Otherwise, use the closest available tool size</p>
        <p className="mt-1">Tool sizes based on standard corner radius socket tools: <a href="https://a.co/d/iEHQvrv" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-[#D1A85D]">Corner Socket Tools Set</a></p>
      </div>
    </div>
  );
}