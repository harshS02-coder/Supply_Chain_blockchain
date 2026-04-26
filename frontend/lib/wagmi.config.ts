// import { createConfig, http } from 'wagmi';
// import { mainnet, sepolia, polygon, hardhat } from 'wagmi/chains';
// import { connectorsForWallets } from '@rainbow-me/rainbowkit';
// import { injectedWallet, metaMaskWallet, walletConnectWallet } from '@rainbow-me/rainbowkit/wallets';

// const appName = 'Supply Chain DApp';
// const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? 'local-dev-project-id';
// type WalletFactoryParams = {
//   projectId: string;
//   walletConnectParameters?: Parameters<typeof walletConnectWallet>[0]['options'];
// };

// const walletList = [
//   {
//     groupName: 'Recommended',
//     wallets: [
//       metaMaskWallet,
//       (_params: WalletFactoryParams) => injectedWallet(),
//       ...(process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
//         ? [
//             (params: WalletFactoryParams) =>
//               walletConnectWallet({
//                 projectId: params.projectId,
//                 options: params.walletConnectParameters,
//               }),
//           ]
//         : []),
//     ],
//   },
// ];

// const connectors = connectorsForWallets(walletList, {
//   appName,
//   projectId: walletConnectProjectId,
// });

// export const config = createConfig({
//   chains: [
//     mainnet,
//     sepolia,
//     polygon,
//     {
//       ...hardhat,
//       // ✅ Disable ENS on localhost — stops CORS errors from eth.merkle.io
//       contracts: {
//         ...hardhat.contracts,
//         ensRegistry: undefined,
//         ensUniversalResolver: undefined,
//       },
//     },
//   ],
//   connectors,
//   transports: {
//     [mainnet.id]:  http(),
//     [sepolia.id]:  http(),
//     [polygon.id]:  http(),
//     [hardhat.id]:  http('http://127.0.0.1:8545'), // ✅ Direct local RPC
//   },
//   ssr: false,
// });



import { createConfig, http } from 'wagmi';
import { hardhat } from 'wagmi/chains'; // 👈 Only import what you need for local dev
import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import { injectedWallet, metaMaskWallet } from '@rainbow-me/rainbowkit/wallets';

const appName = 'Supply Chain DApp';

const walletList = [
  {
    groupName: 'Recommended',
    wallets: [
      metaMaskWallet,
      injectedWallet,
    ],
  },
];

const connectors = connectorsForWallets(walletList, {
  appName,
  projectId: 'YOUR_PROJECT_ID', // RainbowKit requires a string here
});

export const config = createConfig({
  // 1. HARDHAT MUST BE FIRST. This makes it the default chain.
  // 2. REMOVE mainnet/sepolia/polygon for now. This stops background calls to Merkle.io.
  chains: [hardhat], 
  connectors,
  transports: {
    // 3. Explicitly point to your local Hardhat terminal
    [hardhat.id]: http('http://127.0.0.1:8545'), 
  },
  ssr: false,
});