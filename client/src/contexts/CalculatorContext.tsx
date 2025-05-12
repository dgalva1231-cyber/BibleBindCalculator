import { createContext, useEffect, useState, ReactNode } from 'react';
import { calculateValues, convertValue, MM_TO_INCH, INCH_TO_MM } from '@/lib/utils/calculator';

// Define the shape of our state
export interface CalculatorState {
  units: string;
  measurements: {
    bibleWidth: number;
    textBlockHeight: number;
    spineThickness: number;
  };
  settings: {
    yappPercentage: number;
    useFixedYapp: boolean;
    fixedYappValue: number;
    foldoverPercentage: number;
    useFixedFoldover: boolean;
    fixedFoldoverValue: number;
    hingeAllowance: boolean;
    hingeAllowanceValue: number;
    fudgeFactor: boolean;
    numberOfRibs: number;
  };
  calculated: {
    yapp: number;
    foldover: number;
    cover: { width: number; height: number };
    liner: { width: number; height: number };
    hubSpacing: { start: number; interval: number };
    cornerRadius: { 
      cover: { value: number; tool: string };
      liner: { value: number; tool: string };
    };
    alignment: {
      cover: {
        centerLine: number;
        spineStart: number;
        spineEnd: number;
      };
      liner: {
        centerLine: number;
        spineStart: number;
        spineEnd: number;
      };
    };
  };
}

// Define what functions we want to expose through the context
interface CalculatorContextValue {
  state: CalculatorState;
  updateMeasurement: (key: keyof CalculatorState['measurements'], value: number) => void;
  updateSetting: (key: keyof CalculatorState['settings'], value: any) => void;
  setUnits: (units: string) => void;
}

// Create the context with a default value
export const CalculatorContext = createContext<CalculatorContextValue | undefined>(undefined);

// Create the context provider
export function CalculatorProvider({ children }: { children: ReactNode }) {
  // Set up our initial state
  const [state, setState] = useState<CalculatorState>({
    units: 'inches',
    measurements: {
      bibleWidth: 9.5,
      textBlockHeight: 8.75,
      spineThickness: 1.5
    },
    settings: {
      yappPercentage: 25,
      useFixedYapp: false,
      fixedYappValue: 0.25, // Default to 1/4"
      foldoverPercentage: 50,
      useFixedFoldover: false,
      fixedFoldoverValue: 0.25, // Default to 1/4"
      hingeAllowance: false,
      hingeAllowanceValue: 0.125, // Default to 1/8"
      fudgeFactor: false,
      numberOfRibs: 5
    },
    calculated: {
      yapp: 0,
      foldover: 0,
      cover: { width: 0, height: 0 },
      liner: { width: 0, height: 0 },
      hubSpacing: { start: 0, interval: 0 },
      cornerRadius: {
        cover: { value: 0, tool: 'R0' },
        liner: { value: 0, tool: 'R0' }
      },
      alignment: {
        cover: {
          centerLine: 0,
          spineStart: 0,
          spineEnd: 0
        },
        liner: {
          centerLine: 0,
          spineStart: 0,
          spineEnd: 0
        }
      }
    }
  });

  // Update a measurement
  const updateMeasurement = (key: keyof CalculatorState['measurements'], value: number) => {
    setState(prevState => ({
      ...prevState,
      measurements: {
        ...prevState.measurements,
        [key]: value
      }
    }));
  };

  // Update a setting
  const updateSetting = (key: keyof CalculatorState['settings'], value: any) => {
    setState(prevState => ({
      ...prevState,
      settings: {
        ...prevState.settings,
        [key]: value
      }
    }));
  };

  // Change units and convert all measurements
  const setUnits = (units: string) => {
    if (units === state.units) return;
    
    setState(prevState => {
      const fromUnit = prevState.units;
      const toUnit = units;
      
      const convertedMeasurements = {
        bibleWidth: convertValue(prevState.measurements.bibleWidth, fromUnit, toUnit),
        textBlockHeight: convertValue(prevState.measurements.textBlockHeight, fromUnit, toUnit),
        spineThickness: convertValue(prevState.measurements.spineThickness, fromUnit, toUnit)
      };
      
      // Convert fixed values in settings
      const convertedSettings = {
        ...prevState.settings,
        fixedYappValue: convertValue(prevState.settings.fixedYappValue, fromUnit, toUnit),
        fixedFoldoverValue: convertValue(prevState.settings.fixedFoldoverValue, fromUnit, toUnit),
        hingeAllowanceValue: convertValue(prevState.settings.hingeAllowanceValue, fromUnit, toUnit)
      };
      
      return {
        ...prevState,
        units,
        measurements: convertedMeasurements,
        settings: convertedSettings
      };
    });
  };

  // Calculate values whenever state changes
  useEffect(() => {
    try {
      const calculatedValues = calculateValues(state);
      
      // Explicitly preserve all calculated properties including alignment
      setState(prevState => ({
        ...prevState,
        calculated: {
          yapp: calculatedValues.yapp,
          foldover: calculatedValues.foldover,
          cover: calculatedValues.cover,
          liner: calculatedValues.liner,
          hubSpacing: calculatedValues.hubSpacing,
          cornerRadius: calculatedValues.cornerRadius,
          alignment: calculatedValues.alignment
        }
      }));
    } catch (error) {
      console.error('Error calculating values:', error);
    }
  }, [state.measurements, state.settings, state.units]);

  return (
    <CalculatorContext.Provider
      value={{
        state,
        updateMeasurement,
        updateSetting,
        setUnits
      }}
    >
      {children}
    </CalculatorContext.Provider>
  );
}
