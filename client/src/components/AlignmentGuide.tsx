import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCalculator } from '@/hooks/useCalculator';
import { formatValue } from '@/lib/utils/calculator';

export default function AlignmentGuide() {
  const { state } = useCalculator();
  const { units } = state;
  const [activeTab, setActiveTab] = useState('cover');
  
  // Extract the alignment values for both cover and liner
  const { cover, liner } = state.calculated.alignment;

  return (
    <Card className="shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ruler">
            <path d="M21 7 3 7"></path>
            <path d="M7 21 7 3"></path>
            <path d="m14 10-4.5 4.5"></path>
            <path d="m12 12-2.5 2.5"></path>
            <path d="m16 8-2.5 2.5"></path>
            <path d="M2 22 22 2"></path>
          </svg>
          Alignment Guide
        </CardTitle>
        <CardDescription>
          Alignment measurements for precise spine positioning
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="cover" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-2 mb-4">
            <TabsTrigger value="cover">Cover Alignment</TabsTrigger>
            <TabsTrigger value="liner">Liner Alignment</TabsTrigger>
          </TabsList>
          
          <TabsContent value="cover">
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="font-medium">Center Line:</span>
                <span className="text-right font-mono">{formatValue(cover.centerLine, units)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="font-medium">Spine Start:</span>
                <span className="text-right font-mono">{formatValue(cover.spineStart, units)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="font-medium">Spine End:</span>
                <span className="text-right font-mono">{formatValue(cover.spineEnd, units)}</span>
              </div>
            </div>
            

          </TabsContent>
          
          <TabsContent value="liner">
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="font-medium">Center Line:</span>
                <span className="text-right font-mono">{formatValue(liner.centerLine, units)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="font-medium">Spine Start:</span>
                <span className="text-right font-mono">{formatValue(liner.spineStart, units)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="font-medium">Spine End:</span>
                <span className="text-right font-mono">{formatValue(liner.spineEnd, units)}</span>
              </div>
            </div>
            

          </TabsContent>
        </Tabs>
        
        <div className="mt-4 pt-2 border-t border-dashed rounded">
          <div className="text-xs text-muted-foreground">
            <p className="mb-1">Measure from left edge of your material to mark these positions.</p>
            <p>Use these marks to align your spine, stamping, and embossing tools.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}