export default function Popup() {
  return (
    <div className="w-full p-5 bg-[#121214] text-white font-sans border border-gray-800 overflow-hidden">
      <header className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-3">
        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        <h1 className="text-lg font-bold tracking-wide">Bags Eye </h1>
      </header>

      <p className="text-sm text-gray-300 leading-relaxed mb-4">
        Bags Eye is actively scanning profiles. If a creator is in the Bags.fm
        ecosystem, you'll see a badge appear next to their name.
      </p>

      <div className="bg-[#121214] p-3 rounded-lg border border-gray-700 mb-4">
        <div className="text-xs text-gray-400 mb-1.5 uppercase font-semibold tracking-wider">
          Example
        </div>
        <div className="flex items-center">
          <a
            className="font-bold text-md underline"
            href="https://x.com/elonmusk"
            target="_blank"
            rel="noopener noreferrer"
          >
            Elon Musk
          </a>
          <img
            src="/bags-icon.png"
            alt="Bags Icon"
            className="w-[18px] h-[18px] ml-1 align-middle drop-shadow-md"
          />
        </div>
      </div>

      <footer className="text-center pt-4 flex flex-col gap-2 border-t border-gray-800">
        <a
          className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
          href="https://bags.fm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore trending on Bags.fm →
        </a>
        <a
          className="text-[10px] text-gray-500 hover:text-gray-300 transition-colors cursor-pointer flex items-center justify-center gap-1"
          href="https://github.com/just2102/Bags-Eye"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>View on GitHub</span>
        </a>
      </footer>
    </div>
  );
}
