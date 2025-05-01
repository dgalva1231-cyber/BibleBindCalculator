import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export default function RebindingChecklist() {
  const [checklist, setChecklist] = useState<ChecklistSection[]>(() => {
    // Try to load from localStorage if available
    const saved = localStorage.getItem('rebindingChecklist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved checklist', e);
      }
    }
    
    // Default checklist data
    return [
      {
        id: 'prayer-preparation',
        title: '1. Prayer & Preparation',
        items: [
          { id: 'prayer', text: 'Prayer', checked: false },
          { id: 'workspace', text: 'Set aside a quiet, clean workspace', checked: false },
          { id: 'materials', text: 'Gather all materials (Bible, leather, liner, ribbons, tools)', checked: false },
        ]
      },
      {
        id: 'disassembly',
        title: '2. Disassembly',
        items: [
          { id: 'remove-cover', text: 'Remove the old cover carefully', checked: false },
          { id: 'detach-parts', text: 'Detach old liner, ribbons, and headbands', checked: false },
          { id: 'clean-glue', text: 'Clean up excess glue on the spine', checked: false },
          { id: 'inspect-text', text: 'Inspect the text block for loose signatures or damage', checked: false },
          { id: 'reinforce', text: 'Re-glue or reinforce as needed', checked: false },
        ]
      },
      {
        id: 'measuring-cutting',
        title: '3. Measuring & Cutting',
        items: [
          { id: 'measure', text: 'Measure total width, height, and spine thickness', checked: false },
          { id: 'calculator', text: 'Input measurements into the LeatherBind Calculator app', checked: false },
          { id: 'settings', text: 'Select yapp style, foldover, hinge, and fudge factor', checked: false },
          { id: 'cut-leather', text: 'Cut the leather cover to the exact dimensions', checked: false },
          { id: 'cut-liner', text: 'Cut the liner based on calculations', checked: false },
          { id: 'skive', text: 'Skive the leather edges if needed', checked: false },
          { id: 'corners', text: 'Round/cut corners for clean folding', checked: false },
        ]
      },
      {
        id: 'design-layout',
        title: '4. Design & Layout',
        items: [
          { id: 'mark-tool', text: 'Mark and tool the tooled lines or gold lines', checked: false },
          { id: 'emboss', text: 'Add embossing/stamping before assembly', checked: false },
          { id: 'spine-layout', text: 'Prepare for spine rib/hub layout', checked: false },
          { id: 'ribs', text: 'Lightly dampen and form raised ribs or stamp spine guides', checked: false },
        ]
      },
      {
        id: 'assembly',
        title: '5. Assembly',
        items: [
          { id: 'glue-liner', text: 'Glue liner to cover and allow it to dry flat under weight', checked: false },
          { id: 'form-spine', text: 'Form spine area and gently curve the leather', checked: false },
          { id: 'reattach', text: 'Reattach headbands and ribbons', checked: false },
          { id: 'glue-text', text: 'Glue the text block into the cover (spine first, then liner)', checked: false },
          { id: 'press-hinges', text: 'Press the hinges and form the joint lines cleanly', checked: false },
          { id: 'cure', text: 'Let the entire Bible cure under weights or in a book press', checked: false },
        ]
      },
      {
        id: 'finishing',
        title: '6. Finishing Touches',
        items: [
          { id: 'clean-glue-final', text: 'Clean up glue residue and trim any excess liner', checked: false },
          { id: 'inspect', text: 'Inspect corners and edges — touch up skive or tuck folds if needed', checked: false },
          { id: 'condition', text: 'Condition the leather', checked: false },
          { id: 'final-prayer', text: 'Pray again', checked: false },
        ]
      }
    ];
  });

  // Save to localStorage whenever checklist changes
  useEffect(() => {
    localStorage.setItem('rebindingChecklist', JSON.stringify(checklist));
  }, [checklist]);

  const handleCheck = (sectionId: string, itemId: string) => {
    setChecklist(prev => 
      prev.map(section => 
        section.id === sectionId 
          ? {
              ...section,
              items: section.items.map(item => 
                item.id === itemId 
                  ? { ...item, checked: !item.checked } 
                  : item
              )
            } 
          : section
      )
    );
  };

  const resetChecklist = () => {
    if (window.confirm('Are you sure you want to reset the entire checklist?')) {
      setChecklist(prev => 
        prev.map(section => ({
          ...section,
          items: section.items.map(item => ({ ...item, checked: false }))
        }))
      );
    }
  };

  const printChecklist = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="print:hidden flex justify-end items-center mb-6 gap-2">
        <Button 
          variant="outline" 
          onClick={printChecklist}
          className="flex items-center gap-1 border-leather-light text-leather-dark hover:bg-leather-light/50"
        >
          <Printer size={16} />
          <span>Print</span>
        </Button>
        <Button 
          variant="outline" 
          onClick={resetChecklist}
          className="text-red-500 hover:text-red-700 border-leather-light"
        >
          Reset All
        </Button>
      </div>
      
      <h1 className="text-2xl font-serif font-semibold text-leather-dark mb-4 print:text-center">Bible Rebinding Checklist</h1>
      
      <div className="print:text-black">
        <p className="mb-6 text-leather-dark print:text-black">
          Use this checklist to track your progress through the Bible rebinding process. 
          You can mark items as completed, print the checklist, or reset it for your next project.
        </p>
        
        <div className="space-y-8">
          {checklist.map((section) => (
            <div key={section.id} className="border-b border-leather-light pb-6 last:border-b-0">
              <h2 className="text-xl font-serif font-medium text-leather-primary mb-4 print:text-black">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.id} className="flex items-start">
                    <input
                      type="checkbox"
                      id={item.id}
                      checked={item.checked}
                      onChange={() => handleCheck(section.id, item.id)}
                      className="mt-0.5 h-4 w-4 rounded border-leather-light text-leather-primary focus:ring-leather-primary print:border-gray-400"
                    />
                    <label 
                      htmlFor={item.id} 
                      className={`ml-3 ${item.checked ? 'line-through text-gray-500' : 'text-leather-dark'} print:text-black print:no-underline`}
                    >
                      {item.text}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Print styles are defined in index.css */}
    </div>
  );
}