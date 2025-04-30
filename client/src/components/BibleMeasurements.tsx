import { useCalculator } from "@/hooks/useCalculator";
import FractionalInput from "./FractionalInput";

export default function BibleMeasurements() {
  const { state, updateMeasurement } = useCalculator();
  
  return (
    <div className="mb-6">
      <h3 className="text-lg font-serif font-semibold text-leather-dark mb-4">Bible Measurements</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Bible Width */}
        <FractionalInput
          id="bibleWidth"
          label="Total Bible Width (laid flat)"
          value={state.measurements.bibleWidth}
          onChange={(value) => updateMeasurement('bibleWidth', value)}
          units={state.units}
        />
        
        {/* Text Block Height */}
        <FractionalInput
          id="textBlockHeight"
          label="Text Block Height"
          value={state.measurements.textBlockHeight}
          onChange={(value) => updateMeasurement('textBlockHeight', value)}
          units={state.units}
        />
        
        {/* Spine Thickness */}
        <FractionalInput
          id="spineThickness"
          label="Spine Thickness"
          value={state.measurements.spineThickness}
          onChange={(value) => updateMeasurement('spineThickness', value)}
          units={state.units}
        />
      </div>
    </div>
  );
}
