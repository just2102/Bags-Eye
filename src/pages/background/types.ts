export interface IUserData {
  uuid: string;
  type: string;
  membership: {
    tier: string;
  };
  username: string;
  status: string;
  picture: string;
  twitter_userID: string;
  registered_at: string;
  profile_views: number;
  invites: number;
  twitter_data: {
    verified: boolean;
    followers_count: number;
    following_count: number;
    created_at: string;
    url: string;
  };
  primaryWallet: string;
}

export interface ITokenLaunchData {
  isCreator: boolean;
  isFeeShare: boolean;
  lifeTimeFees: string; // lamports
  tokenMint: string;
  wallet: string;
}
