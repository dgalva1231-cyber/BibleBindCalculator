import { Link, useLocation } from "wouter";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="mb-8">
      <div className="text-center relative">
        <div className="absolute right-0 top-0">
          <ThemeToggle />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-leather-dark dark:text-[#F3EED9]">
          <span className="text-leather-primary dark:text-[#D1A85D]">LeatherBind</span> Pro
        </h1>
        <p className="text-leather-dark dark:text-[#BBA88A] mt-2 mb-6">Bible Rebinding Calculator</p>
      </div>
      
      <div className="flex justify-center mb-4">
        <div className="border-b border-leather-light dark:border-[#3D3D3D] w-full max-w-3xl">
          <nav className="flex justify-center">
            <Link href="/about">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/about' 
                ? 'bg-leather-primary text-white dark:bg-[#8B5E3C] dark:text-[#F3EED9]' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light dark:bg-[#1C1C1C]/80 dark:text-[#BBA88A] dark:hover:bg-[#1C1C1C]'}`}>
                About
              </span>
            </Link>
            <Link href="/">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/' 
                ? 'bg-leather-primary text-white dark:bg-[#8B5E3C] dark:text-[#F3EED9]' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light dark:bg-[#1C1C1C]/80 dark:text-[#BBA88A] dark:hover:bg-[#1C1C1C]'}`}>
                Calculator
              </span>
            </Link>
            <Link href="/checklist">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/checklist' 
                ? 'bg-leather-primary text-white dark:bg-[#8B5E3C] dark:text-[#F3EED9]' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light dark:bg-[#1C1C1C]/80 dark:text-[#BBA88A] dark:hover:bg-[#1C1C1C]'}`}>
                Checklist
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
