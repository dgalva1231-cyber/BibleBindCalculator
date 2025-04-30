import React, { useEffect, useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from '@/components/ui/input';

const COMMON_FRACTIONS = [
  { value: 0, label: '0', decimal: 0 },
  { value: 0.0625, label: '1/16', decimal: 0.0625 },
  { value: 0.125, label: '1/8', decimal: 0.125 },
  { value: 0.1875, label: '3/16', decimal: 0.1875 },
  { value: 0.25, label: '1/4', decimal: 0.25 },
  { value: 0.3125, label: '5/16', decimal: 0.3125 },
  { value: 0.375, label: '3/8', decimal: 0.375 },
  { value: 0.4375, label: '7/16', decimal: 0.4375 },
  { value: 0.5, label: '1/2', decimal: 0.5 },
  { value: 0.5625, label: '9/16', decimal: 0.5625 },
  { value: 0.625, label: '5/8', decimal: 0.625 },
  { value: 0.6875, label: '11/16', decimal: 0.6875 },
  { value: 0.75, label: '3/4', decimal: 0.75 },
  { value: 0.8125, label: '13/16', decimal: 0.8125 },
  { value: 0.875, label: '7/8', decimal: 0.875 },
  { value: 0.9375, label: '15/16', decimal: 0.9375 },
];

interface FractionSelectorProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  id: string;
  units: string;
  className?: string;
}

export default function FractionSelector({
  value,
  onChange,
  label,
  id,
  units,
  className = ''
}: FractionSelectorProps) {
  // Split value into whole and fractional parts
  const [wholePart, setWholePart] = useState<number>(Math.floor(value));
  const [fractionPart, setFractionPart] = useState<number>(parseFloat((value - Math.floor(value)).toFixed(4)));

  // Update internal state when external value changes
  useEffect(() => {
    if (units === 'inches') {
      setWholePart(Math.floor(value));
      setFractionPart(parseFloat((value - Math.floor(value)).toFixed(4)));
    } else {
      // For millimeters, use the full value
      setWholePart(value);
      setFractionPart(0);
    }
  }, [value, units]);

  // Find the closest fraction
  const findClosestFraction = (decimal: number) => {
    let closest = COMMON_FRACTIONS[0];
    let minDiff = Math.abs(decimal - closest.decimal);
    
    for (const fraction of COMMON_FRACTIONS) {
      const diff = Math.abs(decimal - fraction.decimal);
      if (diff < minDiff) {
        minDiff = diff;
        closest = fraction;
      }
    }
    
    return closest.value.toString();
  };

  // Update the value when whole or fraction part changes
  const handleWholeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWholePart = parseInt(e.target.value) || 0;
    setWholePart(newWholePart);
    onChange(newWholePart + fractionPart);
  };

  const handleFractionChange = (selectedValue: string) => {
    const newFractionPart = parseFloat(selectedValue);
    setFractionPart(newFractionPart);
    onChange(wholePart + newFractionPart);
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-leather-dark mb-1">
        {label}
      </label>
      <div className="flex space-x-2 items-center">
        {units === 'inches' ? (
          <>
            <Input
              type="number"
              id={id}
              value={wholePart}
              onChange={handleWholeChange}
              min={0}
              className="w-20"
            />
            <Select 
              value={fractionPart.toString()} 
              onValueChange={handleFractionChange}
            >
              <SelectTrigger className="w-[90px]">
                <SelectValue placeholder="Fraction" />
              </SelectTrigger>
              <SelectContent>
                {COMMON_FRACTIONS.map(fraction => (
                  <SelectItem key={fraction.label} value={fraction.value.toString()}>
                    {fraction.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-gray-500 text-sm">in</span>
          </>
        ) : (
          <>
            <Input
              type="number"
              id={id}
              value={wholePart}
              onChange={handleWholeChange}
              min={0}
              className="w-24"
            />
            <span className="text-gray-500 text-sm">mm</span>
          </>
        )}
      </div>
    </div>
  );
}