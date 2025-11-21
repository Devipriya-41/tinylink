// components/Header.tsx
import Link from "next/link";

export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 shrink-0">
      <div className="px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TL</span>
            </div>
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              TinyLink
            </Link>
          </div>
          <nav className="flex space-x-8">
            <Link
              href="/"
              className=" text-lg hover:text-blue-600 font-medium transition-colors duration-200 relative group"
            >
              Dashboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
