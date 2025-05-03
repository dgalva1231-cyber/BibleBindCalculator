import { useState } from 'react';
import { useCalculator } from '@/hooks/useCalculator';
import { formatExportData } from '@/lib/utils/calculator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Download, Copy, Check } from 'lucide-react';

export default function ExportData() {
  const { state } = useCalculator();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  
  // Format the data for export
  const exportData = formatExportData(state);
  
  // Copy to clipboard function
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(exportData);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Dimensions copied to clipboard",
      });
      
      // Reset copied state after 2 seconds
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy. Try the download option instead.",
        variant: "destructive"
      });
    }
  };
  
  // Download as text file
  const downloadData = () => {
    // Create a blob with the formatted data
    const blob = new Blob([exportData], { type: 'text/plain' });
    
    // Create a temporary URL to the blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary link element to trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = `LeatherBindPro-BibleSpecs-${new Date().toISOString().split('T')[0]}.txt`;
    
    // Append to the body, click programmatically, then remove
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Downloaded!",
      description: "Dimensions saved as a text file",
    });
  };
  
  return (
    <div className="flex flex-col md:flex-row gap-3 justify-center mt-6 mb-2">
      <Button
        variant="secondary"
        className="flex items-center gap-2"
        onClick={copyToClipboard}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? 'Copied!' : 'Copy Dimensions'}
      </Button>
      
      <Button
        className="flex items-center gap-2 bg-leather-primary hover:bg-leather-dark"
        onClick={downloadData}
      >
        <Download size={16} />
        Download Specs
      </Button>
    </div>
  );
}