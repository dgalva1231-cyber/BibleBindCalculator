import { useCalculator } from "@/hooks/useCalculator";

export default function BibleMeasurements() {
  const { state, updateMeasurement } = useCalculator();
  
  const inputClasses = "block w-full rounded-md border-leather-light focus:border-leather-primary focus:ring-leather-primary py-2 px-3";
  
  return (
    <div className="mb-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-4">Bible Measurements</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Bible Width */}
        <div>
          <label htmlFor="bibleWidth" className="block text-sm font-medium text-leather-dark mb-1">
            Total Bible Width <span className="text-xs text-gray-500">(laid flat)</span>
          </label>
          <div className="relative mt-1 rounded-md shadow-sm">
            <input 
              type="number" 
              name="bibleWidth" 
              id="bibleWidth" 
              className={inputClasses}
              step={state.units === 'inches' ? "0.0625" : "1"}
              min="0" 
              value={state.measurements.bibleWidth} 
              onChange={(e) => updateMeasurement('bibleWidth', parseFloat(e.target.value) || 0)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm unit-label">
                {state.units === 'inches' ? 'in' : 'mm'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Text Block Height */}
        <div>
          <label htmlFor="textBlockHeight" className="block text-sm font-medium text-leather-dark mb-1">
            Text Block Height
          </label>
          <div className="relative mt-1 rounded-md shadow-sm">
            <input 
              type="number" 
              name="textBlockHeight" 
              id="textBlockHeight" 
              className={inputClasses}
              step={state.units === 'inches' ? "0.0625" : "1"}
              min="0" 
              value={state.measurements.textBlockHeight} 
              onChange={(e) => updateMeasurement('textBlockHeight', parseFloat(e.target.value) || 0)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm unit-label">
                {state.units === 'inches' ? 'in' : 'mm'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Spine Thickness */}
        <div>
          <label htmlFor="spineThickness" className="block text-sm font-medium text-leather-dark mb-1">
            Spine Thickness
          </label>
          <div className="relative mt-1 rounded-md shadow-sm">
            <input 
              type="number" 
              name="spineThickness" 
              id="spineThickness" 
              className={inputClasses}
              step={state.units === 'inches' ? "0.0625" : "1"}
              min="0" 
              value={state.measurements.spineThickness} 
              onChange={(e) => updateMeasurement('spineThickness', parseFloat(e.target.value) || 0)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm unit-label">
                {state.units === 'inches' ? 'in' : 'mm'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
