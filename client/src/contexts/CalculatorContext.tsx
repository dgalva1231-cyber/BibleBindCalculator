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
      hubSpacing: { start: 0, interval: 0 }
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

  // Calculate values whenever measurements, settings, or units change
  useEffect(() => {
    const calculatedValues = calculateValues({
      measurements: state.measurements,
      settings: state.settings,
      units: state.units
    });
    
    setState(prevState => ({
      ...prevState,
      calculated: calculatedValues
    }));
  }, [
    state.measurements.bibleWidth, 
    state.measurements.textBlockHeight, 
    state.measurements.spineThickness,
    state.settings.yappPercentage,
    state.settings.useFixedYapp,
    state.settings.fixedYappValue,
    state.settings.foldoverPercentage,
    state.settings.useFixedFoldover,
    state.settings.fixedFoldoverValue,
    state.settings.hingeAllowance,
    state.settings.hingeAllowanceValue,
    state.settings.fudgeFactor,
    state.settings.numberOfRibs,
    state.units
  ]);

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
