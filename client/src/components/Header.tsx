import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="mb-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-leather-dark">
          <span className="text-leather-primary">LeatherBind</span> Pro
        </h1>
        <p className="text-leather-dark mt-2">Bible Rebinding Calculator</p>
      </div>
      
      <nav className="mt-6 flex justify-center space-x-4 border-b border-leather-light pb-2">
        <Link href="/">
          <span className={`px-4 py-2 font-medium rounded-md cursor-pointer ${location === '/' 
            ? 'bg-leather-primary text-white' 
            : 'text-leather-dark hover:bg-leather-light hover:bg-opacity-50'}`}>
            Calculator
          </span>
        </Link>
        <Link href="/checklist">
          <span className={`px-4 py-2 font-medium rounded-md cursor-pointer ${location === '/checklist' 
            ? 'bg-leather-primary text-white' 
            : 'text-leather-dark hover:bg-leather-light hover:bg-opacity-50'}`}>
            Rebinding Checklist
          </span>
        </Link>
      </nav>
    </header>
  );
}
