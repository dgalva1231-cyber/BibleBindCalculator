import { useCalculator } from "@/hooks/useCalculator";
import { formatValue } from "@/lib/utils/calculator";
import { useState, useEffect } from "react";

type LayoutMode = "single" | "two-piece" | "three-piece";

interface TwoPieceRatio {
  left: number;
  right: number;
}

interface ThreePieceRatio {
  left: number;
  center: number;
  right: number;
}

export default function CoverLayoutPreview() {
  const { state } = useCalculator();
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("single");
  const [twoPieceRatio, setTwoPieceRatio] = useState<TwoPieceRatio>({ left: 67, right: 33 });
  const [threePieceRatio, setThreePieceRatio] = useState<ThreePieceRatio>({ left: 25, center: 50, right: 25 });

  // Calculate the effective cover width (excluding yapp and foldover for layout purposes)
  const effectiveCoverWidth = state.measurements.bibleWidth;
  const totalCoverWidth = state.calculated.cover.width;
  const spineThickness = state.measurements.spineThickness;

  // Calculate section widths based on effective width
  const calculateSectionWidths = () => {
    if (layoutMode === "single") {
      return { sections: [{ width: effectiveCoverWidth, label: "Single Piece", percentage: 100 }] };
    } else if (layoutMode === "two-piece") {
      const leftWidth = (effectiveCoverWidth * twoPieceRatio.left) / 100;
      const rightWidth = (effectiveCoverWidth * twoPieceRatio.right) / 100;
      return {
        sections: [
          { width: leftWidth, label: "Left", percentage: twoPieceRatio.left },
          { width: rightWidth, label: "Right", percentage: twoPieceRatio.right }
        ]
      };
    } else {
      // For three-piece layout, calculate sections to align with spine positioning
      const leftWidth = (effectiveCoverWidth * threePieceRatio.left) / 100;
      const centerWidth = (effectiveCoverWidth * threePieceRatio.center) / 100;
      const rightWidth = (effectiveCoverWidth * threePieceRatio.right) / 100;
      
      return {
        sections: [
          { width: leftWidth, label: "Left", percentage: threePieceRatio.left },
          { width: centerWidth, label: "Center", percentage: threePieceRatio.center },
          { width: rightWidth, label: "Right", percentage: threePieceRatio.right }
        ]
      };
    }
  };

  const sectionData = calculateSectionWidths();
  
  // Calculate spine positioning - for three-piece layout, align with center panel
  let spineStartPosition, spineEndPosition, spinePosition;
  
  if (layoutMode === "three-piece") {
    // For three-piece layout, align spine with center panel
    // The visual sections are positioned within effectiveCoverWidth starting at yapp+foldover
    
    const yappAndFoldover = state.calculated.yapp + state.calculated.foldover;
    
    // Calculate where center panel starts and ends within the effective cover area
    const leftPanelWidthInEffective = (effectiveCoverWidth * threePieceRatio.left) / 100;
    const centerPanelWidthInEffective = (effectiveCoverWidth * threePieceRatio.center) / 100;
    
    // Position spine at center of the center panel
    // Start from yapp+foldover offset, then add left panel width, then center within center panel
    const centerPanelStartAbsolute = yappAndFoldover + leftPanelWidthInEffective;
    const centerPanelCenterAbsolute = centerPanelStartAbsolute + (centerPanelWidthInEffective / 2);
    
    spinePosition = centerPanelCenterAbsolute;
    spineStartPosition = spinePosition - (spineThickness / 2);
    spineEndPosition = spinePosition + (spineThickness / 2);
    
    // Debug logging
    console.log('Spine Positioning Debug:', {
      totalCoverWidth,
      effectiveCoverWidth,
      yappAndFoldover,
      threePieceRatio,
      leftPanelWidthInEffective,
      centerPanelWidthInEffective,
      centerPanelStartAbsolute,
      centerPanelCenterAbsolute,
      spinePosition,
      spineStartPosition,
      spineEndPosition,
      spineStartPercent: (spineStartPosition / totalCoverWidth) * 100,
      spineEndPercent: (spineEndPosition / totalCoverWidth) * 100,
      spineCenterPercent: (spinePosition / totalCoverWidth) * 100
    });
  } else {
    // For single and two-piece layouts, center spine on bible
    const yappAndFoldover = state.calculated.yapp + state.calculated.foldover;
    const bibleStartPosition = yappAndFoldover;
    const bibleCenterPosition = bibleStartPosition + (effectiveCoverWidth / 2);
    
    spinePosition = bibleCenterPosition;
    spineStartPosition = bibleCenterPosition - (spineThickness / 2);
    spineEndPosition = bibleCenterPosition + (spineThickness / 2);
  }

  // Handle two-piece ratio changes
  const handleTwoPieceChange = (left: number) => {
    const right = 100 - left;
    setTwoPieceRatio({ left, right });
  };

  // Handle three-piece ratio changes with intelligent auto-adjustment
  const handleThreePieceChange = (section: keyof ThreePieceRatio, value: number) => {
    if (section === "center") {
      // When center changes, adjust left and right proportionally
      const remaining = 100 - value;
      const currentOuter = threePieceRatio.left + threePieceRatio.right;
      
      if (currentOuter > 0) {
        // Maintain the ratio between left and right
        const leftRatio = threePieceRatio.left / currentOuter;
        const rightRatio = threePieceRatio.right / currentOuter;
        
        setThreePieceRatio({
          left: Math.round(remaining * leftRatio),
          center: value,
          right: Math.round(remaining * rightRatio)
        });
      } else {
        // If outer panels are 0, split remaining equally
        setThreePieceRatio({
          left: Math.round(remaining / 2),
          center: value,
          right: Math.round(remaining / 2)
        });
      }
    } else if (section === "left") {
      // When left changes, adjust right to maintain 100% (keep center fixed)
      const remaining = 100 - value - threePieceRatio.center;
      if (remaining >= 0) {
        setThreePieceRatio({
          left: value,
          center: threePieceRatio.center,
          right: remaining
        });
      }
    } else if (section === "right") {
      // When right changes, adjust left to maintain 100% (keep center fixed)
      const remaining = 100 - value - threePieceRatio.center;
      if (remaining >= 0) {
        setThreePieceRatio({
          left: remaining,
          center: threePieceRatio.center,
          right: value
        });
      }
    }
  };

  // Auto-adjust to maintain 100% total (fallback for edge cases)
  const normalizeThreePieceRatio = () => {
    const total = threePieceRatio.left + threePieceRatio.center + threePieceRatio.right;
    if (Math.abs(total - 100) > 1) { // Only adjust if significantly off
      const factor = 100 / total;
      setThreePieceRatio({
        left: Math.round(threePieceRatio.left * factor),
        center: Math.round(threePieceRatio.center * factor),
        right: Math.round(threePieceRatio.right * factor)
      });
    }
  };

  useEffect(() => {
    if (layoutMode === "three-piece") {
      normalizeThreePieceRatio();
    }
  }, [threePieceRatio, layoutMode]);

  return (
    <div className="bg-white text-leather-dark rounded-md p-4 mt-6">
      <h4 className="text-lg font-serif font-semibold text-leather-primary mb-4">Cover Layout Preview</h4>
      
      {/* Layout Mode Selector */}
      <div className="mb-4">
        <label htmlFor="layout-mode" className="block text-sm font-medium text-leather-dark mb-2">
          Layout Mode
        </label>
        <select
          id="layout-mode"
          value={layoutMode}
          onChange={(e) => setLayoutMode(e.target.value as LayoutMode)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-leather-primary focus:border-transparent"
        >
          <option value="single">Single-Piece Cover</option>
          <option value="two-piece">Two-Piece Cover</option>
          <option value="three-piece">Three-Piece Cover</option>
        </select>
      </div>

      {/* Two-Piece Ratio Controls */}
      {layoutMode === "two-piece" && (
        <div className="mb-4">
          <label htmlFor="two-piece-ratio" className="block text-sm font-medium text-leather-dark mb-2">
            Left/Right Ratio: {twoPieceRatio.left}% / {twoPieceRatio.right}%
          </label>
          <input
            id="two-piece-ratio"
            type="range"
            min="20"
            max="80"
            value={twoPieceRatio.left}
            onChange={(e) => handleTwoPieceChange(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>20% / 80%</span>
            <span>50% / 50%</span>
            <span>80% / 20%</span>
          </div>
        </div>
      )}

      {/* Three-Piece Ratio Controls */}
      {layoutMode === "three-piece" && (
        <div className="mb-4 space-y-3">
          <div>
            <label className="block text-sm font-medium text-leather-dark mb-1">
              Left Panel: {threePieceRatio.left}%
            </label>
            <input
              type="range"
              min="5"
              max="80"
              value={threePieceRatio.left}
              onChange={(e) => handleThreePieceChange("left", parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-leather-dark mb-1">
              Center Panel: {threePieceRatio.center}%
            </label>
            <input
              type="range"
              min="10"
              max="80"
              value={threePieceRatio.center}
              onChange={(e) => handleThreePieceChange("center", parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-leather-dark mb-1">
              Right Panel: {threePieceRatio.right}%
            </label>
            <input
              type="range"
              min="5"
              max="80"
              value={threePieceRatio.right}
              onChange={(e) => handleThreePieceChange("right", parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="text-sm text-gray-600">
            Total: {threePieceRatio.left + threePieceRatio.center + threePieceRatio.right}%
            {(threePieceRatio.left + threePieceRatio.center + threePieceRatio.right) !== 100 && (
              <span className="text-red-500 ml-2">
                (Will auto-adjust to 100%)
              </span>
            )}
          </div>
        </div>
      )}

      {/* Visual Preview */}
      <div className="mb-4">
        <div className="relative bg-gray-100 border border-gray-300 rounded-md p-4">
          {/* Cover Preview */}
          <div className="relative h-16 bg-leather-light rounded-md overflow-hidden border-2 border-leather-primary">
            {/* Yapp and Foldover margins */}
            <div 
              className="absolute inset-y-0 left-0 bg-leather-secondary opacity-30"
              style={{ width: `${((state.calculated.yapp + state.calculated.foldover) / totalCoverWidth) * 100}%` }}
            />
            <div 
              className="absolute inset-y-0 right-0 bg-leather-secondary opacity-30"
              style={{ width: `${((state.calculated.yapp + state.calculated.foldover) / totalCoverWidth) * 100}%` }}
            />
            
            {/* Main sections */}
            <div 
              className="absolute inset-y-0 flex"
              style={{ 
                left: `${((state.calculated.yapp + state.calculated.foldover) / totalCoverWidth) * 100}%`,
                width: `${(effectiveCoverWidth / totalCoverWidth) * 100}%`
              }}
            >
              {sectionData.sections.map((section, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 border-r-2 border-leather-primary flex items-center justify-center text-xs font-medium text-white ${
                    index === 0 ? 'bg-leather-primary' : 
                    index === 1 ? 'bg-orange-600' : 'bg-amber-600'
                  }`}
                  style={{ width: `${section.percentage}%` }}
                  title={`${section.label}: ${formatValue(section.width, state.units)}`}
                >
                  <div className="text-center">
                    <div>{section.label}</div>
                    <div className="text-xs opacity-90">{section.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Spine area and hinge markers */}
            <div 
              className="absolute inset-y-0 bg-red-200 z-10 opacity-50"
              style={{ 
                left: `${(spineStartPosition / totalCoverWidth) * 100}%`,
                width: `${(spineThickness / totalCoverWidth) * 100}%`
              }}
              title={`Spine Area: ${formatValue(spineThickness, state.units)}`}
            />
            
            {/* Left hinge marker (spine start) */}
            <div 
              className="absolute inset-y-0 w-1 bg-red-600 z-20"
              style={{ left: `${(spineStartPosition / totalCoverWidth) * 100}%` }}
              title="Left Hinge"
            />
            
            {/* Right hinge marker (spine end) */}
            <div 
              className="absolute inset-y-0 w-1 bg-red-600 z-20"
              style={{ left: `${(spineEndPosition / totalCoverWidth) * 100}%` }}
              title="Right Hinge"
            />
            
            {/* Spine center line */}
            <div 
              className="absolute inset-y-0 w-0.5 bg-red-800 z-30"
              style={{ left: `${(spinePosition / totalCoverWidth) * 100}%` }}
              title="Spine Center"
            />
          </div>

          {/* Labels */}
          <div className="flex justify-between items-center mt-2 text-xs text-gray-600">
            <span>Yapp + Foldover</span>
            <div className="flex items-center space-x-4 text-red-600 font-medium">
              <span>Left Hinge</span>
              <span>Spine ({formatValue(spineThickness, state.units)})</span>
              <span>Right Hinge</span>
            </div>
            <span>Yapp + Foldover</span>
          </div>
        </div>
      </div>

      {/* Measurements */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Total Cover Width:</span>
          <span>{formatValue(totalCoverWidth, state.units)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="font-medium">Effective Layout Width:</span>
          <span>{formatValue(effectiveCoverWidth, state.units)}</span>
        </div>
        
        {/* Individual section measurements */}
        {layoutMode !== "single" && (
          <div className="border-t pt-2 mt-3">
            <div className="text-sm font-medium text-leather-dark mb-2">Section Measurements:</div>
            {sectionData.sections.map((section, index) => (
              <div key={index} className="flex justify-between text-sm text-gray-600">
                <span>{section.label} ({section.percentage}%):</span>
                <span>{formatValue(section.width, state.units)}</span>
              </div>
            ))}
          </div>
        )}
        

      </div>
    </div>
  );
}