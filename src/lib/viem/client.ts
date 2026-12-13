import { createPublicClient, http, fallback } from 'viem';
import { base } from 'viem/chains';

const ALCHEMY_GM_RPC_URL = import.meta.env.VITE_ALCHEMY_GM_RPC_URL;
const ALCHEMY_MINING_RPC_URL = import.meta.env.VITE_ALCHEMY_MINING_RPC_URL;
const ALCHEMY_TIPS_RPC_URL = import.meta.env.VITE_ALCHEMY_TIPS_RPC_URL;
const ALCHEMY_OG_RPC_URL = import.meta.env.VITE_ALCHEMY_OG_RPC_URL;
const ALCHEMY_X_RPC_URL = import.meta.env.VITE_ALCHEMY_X_RPC_URL;
const ALCHEMY_NAME_RPC_URL = import.meta.env.VITE_ALCHEMY_NAME_RPC_URL;
const ALCHEMY_EARLY_RPC_URL = import.meta.env.VITE_ALCHEMY_EARLY_RPC_URL;
const ALCHEMY_STAKE_RPC_URL = import.meta.env.VITE_ALCHEMY_STAKE_RPC_URL;
const ALCHEMY_DROP_RPC_URL = import.meta.env.VITE_ALCHEMY_DROP_RPC_URL;
const ALCHEMY_CAN_RPC_URL = import.meta.env.VITE_ALCHEMY_CAN_RPC_URL;

if (!ALCHEMY_GM_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_GM_RPC_URL environment variable');
}

if (!ALCHEMY_MINING_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_MINING_RPC_URL environment variable');
}

if (!ALCHEMY_TIPS_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_TIPS_RPC_URL environment variable');
}

if (!ALCHEMY_OG_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_OG_RPC_URL environment variable');
}

if (!ALCHEMY_X_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_X_RPC_URL environment variable');
}

if (!ALCHEMY_NAME_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_NAME_RPC_URL environment variable');
}

if (!ALCHEMY_EARLY_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_EARLY_RPC_URL environment variable');
}

if (!ALCHEMY_STAKE_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_STAKE_RPC_URL environment variable');
}

if (!ALCHEMY_DROP_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_DROP_RPC_URL environment variable');
}

if (!ALCHEMY_CAN_RPC_URL) {
  throw new Error('Missing VITE_ALCHEMY_CAN_RPC_URL environment variable');
}

// Публичные резервные узлы. Если основной Alchemy-RPC обрывается (частая проблема
// международных соединений), запрос мгновенно уходит на резерв вместо долгого ретрая.
const FALLBACK_RPC_URLS = ['https://base-rpc.publicnode.com', 'https://mainnet.base.org'];

// Не ждём дольше 8 секунд и не повторяем один и тот же узел — сразу переключаемся.
const REQUEST_TIMEOUT = 8_000;

function makeTransport(primaryUrl: string) {
  return fallback(
    [
      http(primaryUrl, { timeout: REQUEST_TIMEOUT, retryCount: 0 }),
      ...FALLBACK_RPC_URLS.map((url) => http(url, { timeout: REQUEST_TIMEOUT, retryCount: 0 })),
    ],
    { rank: false },
  );
}

// Клиент для GM фич
export const publicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_GM_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Mining (Staking & Tools)
export const miningPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_MINING_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Tips (BuyMeACoffee)
export const tipsPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_TIPS_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для OG (Mining Badge & Registry)
export const ogPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_OG_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для X (Drub, Welcome, XRole)
export const xPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_X_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Names & Rewards (NameContract, NameReward, HeliReward)
export const namePublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_NAME_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Early Bird & Whale (EarlyBird, WhaleContract)
export const earlyPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_EARLY_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Staking & Rewards (StakingContract, StakeRewardClaim, BadgeStake)
export const stakePublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_STAKE_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для Airdrop (HashAirdropFinal)
export const dropPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_DROP_RPC_URL),
  batch: {
    multicall: true,
  },
});

// Клиент для CAN (HashMinerBurnRedeem)
export const canPublicClient = createPublicClient({
  chain: base,
  transport: makeTransport(ALCHEMY_CAN_RPC_URL),
  batch: {
    multicall: true,
  },
});
