import React, { useState, useEffect } from 'react';
import { parseFractionalInch } from '@/lib/utils/calculator';

interface FractionalInputProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  id: string;
  units: string;
  className?: string;
  showUnitLabel?: boolean;
}

export default function FractionalInput({
  value,
  onChange,
  label,
  id,
  units,
  className = '',
  showUnitLabel = true
}: FractionalInputProps) {
  // State to track the input string value
  const [inputValue, setInputValue] = useState<string>('');
  
  // Convert numeric value to string when value or units change
  useEffect(() => {
    if (units === 'millimeters') {
      // Keep the internal value as precise as possible
      // Only format for display purposes, not for computation
      const displayValue = value.toFixed(1);
      
      // If the user has modified the value, don't override their input
      if (document.activeElement?.id !== id) {
        setInputValue(displayValue);
      }
    } else {
      // For inches, start with decimal value that user will modify
      const wholePart = Math.floor(value);
      const decimalPart = value - wholePart;
      
      if (decimalPart === 0) {
        setInputValue(wholePart.toString());
      } else {
        // Only set inputValue from number if it hasn't been manually edited
        if (!inputValue || !inputValue.includes('/')) {
          setInputValue(value.toString());
        }
      }
    }
  }, [value, units, id, inputValue]);
  
  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInputValue = e.target.value;
    setInputValue(newInputValue);
    
    if (units === 'inches') {
      // For inches, parse the fractional or decimal input
      const parsedValue = parseFractionalInch(newInputValue);
      if (!isNaN(parsedValue)) {
        onChange(parsedValue);
      }
    } else {
      // For millimeters, parse as float
      const parsedValue = parseFloat(newInputValue);
      if (!isNaN(parsedValue)) {
        onChange(parsedValue);
      }
    }
  };
  
  const inputStep = units === 'inches' ? '0.0625' : '0.1';
  const inputClasses = "block w-full rounded-md border-leather-light focus:border-leather-primary focus:ring-leather-primary py-2 px-3";
  
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-leather-dark mb-1">
        {label}
      </label>
      <div className="relative mt-1 rounded-md shadow-sm">
        <input 
          type={units === 'inches' ? "text" : "number"} 
          name={id} 
          id={id} 
          className={inputClasses}
          step={inputStep}
          min="0" 
          value={inputValue} 
          onChange={handleInputChange}
          placeholder={units === 'inches' ? "e.g. 8 7/16" : ""}
        />
        {showUnitLabel && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-gray-500 sm:text-sm unit-label">
              {units === 'inches' ? 'in' : 'mm'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}