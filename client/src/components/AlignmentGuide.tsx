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
            
            {/* Visual spine position representation - Cover */}
            <div className="mt-4 relative h-16 bg-leather-lightest/20 rounded-sm border border-leather-light/30">
              {/* Cover width representation */}
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-[10px] text-muted-foreground">
                Cover Width
              </div>
              
              {/* Center line */}
              <div className="absolute top-0 left-1/2 h-full w-px bg-leather-primary/60 z-10">
                <div className="absolute top-1 left-1/2 transform -translate-x-1/2 bg-leather-primary/80 text-[8px] px-1 rounded whitespace-nowrap">
                  Center
                </div>
              </div>
              
              {/* Spine representation */}
              <div 
                className="absolute top-0 h-full bg-leather-primary/25 border-x border-leather-primary/70"
                style={{
                  left: `${(cover.spineStart / state.calculated.cover.width) * 100}%`, 
                  width: `${((cover.spineEnd - cover.spineStart) / state.calculated.cover.width) * 100}%`
                }}
              >
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-[9px] text-leather-primary whitespace-nowrap">
                  Spine
                </div>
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
            
            {/* Visual spine position representation - Liner */}
            <div className="mt-4 relative h-16 bg-leather-lightest/20 rounded-sm border border-leather-light/30">
              {/* Liner width representation */}
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-[10px] text-muted-foreground">
                Liner Width
              </div>
              
              {/* Center line */}
              <div className="absolute top-0 left-1/2 h-full w-px bg-leather-primary/60 z-10">
                <div className="absolute top-1 left-1/2 transform -translate-x-1/2 bg-leather-primary/80 text-[8px] px-1 rounded whitespace-nowrap">
                  Center
                </div>
              </div>
              
              {/* Spine representation */}
              <div 
                className="absolute top-0 h-full bg-leather-primary/25 border-x border-leather-primary/70"
                style={{
                  left: `${(liner.spineStart / state.calculated.liner.width) * 100}%`, 
                  width: `${((liner.spineEnd - liner.spineStart) / state.calculated.liner.width) * 100}%`
                }}
              >
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-[9px] text-leather-primary whitespace-nowrap">
                  Spine
                </div>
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