import { Mail, Facebook } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-leather-light p-6">
      <div className="prose prose-leather max-w-none">
        <h1 className="text-2xl font-serif font-semibold text-leather-dark mb-4">About LeatherBind Calculator</h1>
        
        <p className="text-leather-dark">
          LeatherBind Calculator is a precision tool designed for Bible and book rebinders who value accuracy, craftsmanship, and efficiency. 
          Whether you're a hobbyist or a professional rebinder, our app provides exact measurements for leather covers, liners, yapp styles, 
          foldovers, and more — eliminating guesswork and material waste.
        </p>
        
        <p className="text-leather-dark mt-4">
          Built out of real workshop experience, LeatherBind Calculator streamlines the rebinding process with tools for:
        </p>
        
        <ul className="mt-2 space-y-2 text-leather-dark">
          <li className="flex items-center">
            <span className="text-leather-primary mr-2">•</span>
            Cover and liner dimension generation (inches or millimeters)
          </li>
          <li className="flex items-center">
            <span className="text-leather-primary mr-2">•</span>
            Yapp and foldover customization
          </li>
          <li className="flex items-center">
            <span className="text-leather-primary mr-2">•</span>
            Hinge allowance and optional fudge factor
          </li>
          <li className="flex items-center">
            <span className="text-leather-primary mr-2">•</span>
            Raised hub spacing on the spine
          </li>
        </ul>
        
        <p className="text-leather-dark mt-4">
          What started as a personal solution to avoid costly mistakes is now a smart, reliable resource for rebinders worldwide.
        </p>
        
        <p className="text-leather-dark mt-4">
          I am committed to continually improving this app to meet the needs of the rebinding community. For support or suggestions, feel free to contact me.
        </p>
        
        <div className="mt-6 space-y-2">
          <div className="flex items-center">
            <Mail size={18} className="text-leather-primary mr-2" />
            <a href="mailto:dgalva1231@gmail.com" className="text-leather-primary hover:underline">dgalva1231@gmail.com</a>
          </div>
          
          <div className="flex items-center">
            <Facebook size={18} className="text-leather-primary mr-2" />
            <a href="https://facebook.com/DavidGalvan" target="_blank" rel="noopener noreferrer" className="text-leather-primary hover:underline">
              facebook.com/DavidGalvan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}