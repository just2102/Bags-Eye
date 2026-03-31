import { ITokenLaunchData, IUserData } from "./types";

export const fetchFeeShare = async ({
  handle,
  provider,
}: {
  handle: string;
  provider: string;
}): Promise<{ success: boolean; response: { wallet: string } }> => {
  const API_KEY = import.meta.env.VITE_BAGS_API_KEY;
  if (!API_KEY) throw new Error("BAGS_API_KEY is not defined");
  const BASE_URL = "https://public-api-v2.bags.fm/api/v1";

  try {
    const res = await fetch(
      `${BASE_URL}/token-launch/fee-share/wallet/v2?username=${handle}&provider=${provider}`,
      {
        headers: { "x-api-key": API_KEY },
      },
    );

    return await res.json();
  } catch (error) {
    return { success: false, response: { wallet: "" } };
  }
};

export const fetchBagsData = async ({
  handle,
}: {
  handle: string;
}): Promise<{ isUser: boolean; totalBags: number }> => {
  try {
    const userRes = await fetch(`https://api2.bags.fm/api/v1/user/${handle}`);
    const userData = (await userRes.json()).response as IUserData;
    const userUUID = userData.uuid;

    if (!userUUID || typeof userData === "string") {
      return {
        isUser: false,
        totalBags: 0,
      };
    }

    const tokenLaunchRes = await fetch(
      `https://api2.bags.fm/api/v1/token-launch/user/tokens?userUUID=${userUUID}`,
    );
    const tokenLaunchData = (await tokenLaunchRes.json())
      .response as ITokenLaunchData[];

    return {
      isUser: true,
      totalBags: tokenLaunchData.length,
    };
  } catch (error: any) {
    console.error("Earnings Aggregation Error:", error);
    return {
      isUser: false,
      totalBags: 0,
    };
  }
};
