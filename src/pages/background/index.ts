import { fetchBagsData, fetchFeeShare } from "./utils";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "CHECK_BAGS_USER") {
    (async () => {
      try {
        const { handle, provider } = request.payload;

        const [feeShareData, bagsData] = await Promise.all([
          fetchFeeShare({ handle, provider }),
          fetchBagsData({ handle }),
        ]);

        sendResponse({
          isUser: bagsData.isUser,
          wallet: feeShareData.response?.wallet || "",
          totalBags: bagsData.totalBags,
        });
      } catch (error) {
        console.error("Background logic error:", error);
        sendResponse({ isUser: false, totalBags: 0, error: "Internal Error" });
      }
    })();

    return true;
  }
});
