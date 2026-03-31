import { useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useHoverDelay } from "../hooks/useHoverDelay";
import bagsIcon from "/bags-icon.png";
import { InfoTooltip } from "./InfoTooltip";

interface BagsBadgeProps {
  wallet: string;
  handle: string;
  totalBags: string | null;
}

export const BagsBadge: React.FC<BagsBadgeProps> = ({
  wallet,
  handle,
  totalBags,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });

  const iconRef = useRef<HTMLImageElement>(null);
  const { clear: cancelClose, schedule: scheduleClose } = useHoverDelay(300);

  const fetchBags = useCallback(() => {
    if (totalBags !== null) return;
  }, [handle, totalBags]);

  const handleIconEnter = useCallback(() => {
    cancelClose();

    if (iconRef.current) {
      const rect = iconRef.current.getBoundingClientRect();
      setTooltipPos({
        top: rect.bottom + 8,
        left: rect.left + rect.width / 2,
      });
    }

    setIsOpen(true);
    fetchBags();
  }, [cancelClose, fetchBags]);

  const handleLeave = useCallback(() => {
    scheduleClose(() => setIsOpen(false));
  }, [scheduleClose]);

  return (
    <div
      className="relative inline-flex items-center ml-1"
      onMouseEnter={handleIconEnter}
      onMouseLeave={handleLeave}
    >
      <img
        ref={iconRef}
        src={chrome.runtime.getURL(bagsIcon)}
        alt="Bags.fm User"
        className="w-[18px] h-[18px] cursor-pointer align-middle transition-transform hover:scale-110"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          window.open(`https://bags.fm/${handle}`, "_blank");
        }}
      />
      {isOpen &&
        createPortal(
          <InfoTooltip
            wallet={wallet}
            handle={handle}
            totalBags={totalBags}
            cancelClose={cancelClose}
            handleLeave={handleLeave}
            tooltipPos={tooltipPos}
          />,
          document.body,
        )}
    </div>
  );
};
