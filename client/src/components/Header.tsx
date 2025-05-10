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
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-leather-dark">
          <span className="text-leather-primary">LeatherBind</span> Pro
        </h1>
        <p className="text-leather-dark mt-2 mb-6">Bible Rebinding Calculator</p>
      </div>
      
      <div className="flex justify-center mb-4">
        <div className="border-b border-leather-light w-full max-w-3xl">
          <nav className="flex justify-center">
            <Link href="/about">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/about' 
                ? 'bg-leather-primary text-white' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light'}`}>
                About
              </span>
            </Link>
            <Link href="/">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/' 
                ? 'bg-leather-primary text-white' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light'}`}>
                Calculator
              </span>
            </Link>
            <Link href="/checklist">
              <span className={`px-6 py-2 font-medium cursor-pointer rounded-t-md ${location === '/checklist' 
                ? 'bg-leather-primary text-white' 
                : 'bg-leather-light/60 text-leather-dark hover:bg-leather-light'}`}>
                Checklist
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
