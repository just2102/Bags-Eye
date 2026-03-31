import { createRoot } from "react-dom/client";
import { BagsBadge } from "./components/BagsBadge";
import "./style.css";

const injectBadge = async () => {
  const host = window.location.hostname;
  const provider =
    host.includes("x.com") || host.includes("twitter.com")
      ? "twitter"
      : "github";

  const pathParts = window.location.pathname.split("/");
  const handle = pathParts[1]?.toLowerCase();
  const reserved = [
    "home",
    "explore",
    "notifications",
    "messages",
    "settings",
    "search",
  ];

  if (!handle || reserved.includes(handle) || pathParts.length > 2) return;

  const nameHeader = document.querySelector(
    '[data-testid="UserName"], .vcard-names',
  );

  if (nameHeader && nameHeader.getAttribute("data-bags-checked") !== handle) {
    nameHeader.setAttribute("data-bags-checked", handle);

    const existingContainer = nameHeader.querySelector(".bags-react-root");
    if (existingContainer) existingContainer.remove();

    chrome.runtime.sendMessage(
      {
        type: "CHECK_BAGS_USER",
        payload: { handle, provider },
      },
      (response) => {
        const currentHandle = window.location.pathname
          .split("/")[1]
          ?.toLowerCase();

        if (response?.isUser && currentHandle === handle) {
          const container = document.createElement("span");
          container.className = "bags-react-root inline-block";

          const target =
            nameHeader.querySelector("span") || nameHeader.querySelector("h1");
          if (target) {
            target.appendChild(container);

            const root = createRoot(container);
            root.render(
              <BagsBadge
                wallet={response.wallet}
                handle={handle}
                totalBags={response.totalBags}
              />,
            );
          }
        }
      },
    );
  }
};

const renderBadge = (container: Element, wallet: string, handle: string) => {
  const badge = document.createElement("img");
  badge.className = "bags-badge";
  badge.src = chrome.runtime.getURL("bags-icon.png");
  badge.style.width = "18px";
  badge.style.height = "18px";
  badge.style.marginLeft = "4px";
  badge.style.verticalAlign = "middle";
  badge.style.cursor = "pointer";

  const shortWallet = `${wallet.slice(0, 4)}...${wallet.slice(-4)}`;
  badge.title = `Bags.fm User | Wallet: ${shortWallet}`;

  badge.onclick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    window.open(`https://bags.fm/${handle}`, "_blank");
  };

  const nameText =
    container.querySelector("span") || container.querySelector("h1");
  if (nameText) nameText.appendChild(badge);
};

new MutationObserver(injectBadge).observe(document.body, {
  childList: true,
  subtree: true,
});
