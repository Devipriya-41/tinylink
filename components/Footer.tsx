// components/Footer.tsx
export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 shrink-0">
      <div className="py-6 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">TL</span>
            </div>
            <p className="text-gray-600 font-medium">TinyLink</p>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} TinyLink. Shorten your URLs with style.
          </p>
        </div>
      </div>
    </footer>
  );
}
