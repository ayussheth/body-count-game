import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { baseSepolia, base } from 'wagmi/chains';

export const wagmiConfig = getDefaultConfig({
  appName: 'Body Count Game',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_ID || 'bodycount-game-demo',
  chains: [baseSepolia, base],
  ssr: true,
});
