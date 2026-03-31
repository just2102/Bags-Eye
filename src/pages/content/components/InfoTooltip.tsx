import bagsIcon from "/bags-icon.png";

interface InfoTooltipProps {
  wallet: string;
  handle: string;
  totalBags: string | null;
  isLoading?: boolean;
  cancelClose: () => void;
  handleLeave: () => void;
  tooltipPos: { top: number; left: number };
}

export const InfoTooltip = ({
  wallet,
  handle,
  totalBags,
  isLoading,
  cancelClose,
  handleLeave,
  tooltipPos,
}: InfoTooltipProps) => {
  const shortWallet = `${wallet.slice(0, 4)}...${wallet.slice(-4)}`;

  return (
    <div
      className="animate-tooltip-in fixed z-999999 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[10px] shadow-[0_0_0_1px_#2aff4420,0_8px_24px_rgba(0,0,0,0.8)] px-3 py-[10px] min-w-[172px] font-['Inter',system-ui,sans-serif] text-white"
      onMouseEnter={cancelClose}
      onMouseLeave={handleLeave}
      style={{
        top: tooltipPos.top,
        left: tooltipPos.left,
      }}
    >
      <div className="flex items-center gap-[7px] mb-[7px]">
        <img
          src={chrome.runtime.getURL(bagsIcon)}
          alt=""
          className="w-[15px] h-[15px] opacity-90"
        />
        <span className="text-[11px] font-bold tracking-[0.01em] text-white">
          bags.fm
        </span>
      </div>

      <div className="text-[11px] font-mono text-[#555] mb-2 tracking-[0.03em]">
        {shortWallet}
      </div>

      <div className="h-px bg-[#1c1c1c] mb-2" />

      <div className="flex justify-between items-center">
        <span className="text-[11px] text-[#555] font-medium">Total Bags</span>
        <span className="text-[12px] font-bold text-[#2aff44] tracking-[-0.01em]">
          {isLoading ? (
            <span className="text-[#333] font-normal">···</span>
          ) : (
            totalBags
          )}
        </span>
      </div>

      <a
        href={`https://bags.fm/$${handle}`}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="block mt-[9px] py-[5px] text-center text-[11px] font-semibold text-[#0a0a0a]! bg-[#2aff44] rounded-[6px] no-underline tracking-[0.01em] transition-opacity duration-150 hover:opacity-85"
      >
        View Profile →
      </a>
    </div>
  );
};
