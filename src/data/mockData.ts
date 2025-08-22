export interface ICO {
  icoId: string;
  creatorWallet: string;
  tokenName: string;
  tokenSymbol: string;
  targetAmount: number;
  raisedAmount: number;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'completed' | 'failed';
  escrowContractAddress?: string;
  tokenContractAddress?: string;
  description: string;
}

export interface StakingTier {
  tierId: string;
  icoId: string;
  tierName: string;
  minStakedAmount: number;
  lockDurationDays: number;
  benefitDescription: string;
}

export interface Contribution {
  contributionId: string;
  icoId: string;
  contributorWallet: string;
  amount: number;
  tokenType: 'SOL' | 'USDC';
  transactionHash: string;
  timestamp: string;
}

export const mockICOs: ICO[] = [
  {
    icoId: '1',
    creatorWallet: '0x1234...5678',
    tokenName: 'DegenCoin',
    tokenSymbol: 'DEGEN',
    targetAmount: 1000000,
    raisedAmount: 750000,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'active',
    description: 'The ultimate degen token for true crypto natives. Built by degens, for degens.',
  },
  {
    icoId: '2',
    creatorWallet: '0x9876...5432',
    tokenName: 'MoonToken',
    tokenSymbol: 'MOON',
    targetAmount: 500000,
    raisedAmount: 125000,
    startDate: '2024-01-20',
    endDate: '2024-02-20',
    status: 'active',
    description: 'To the moon and beyond! A community-driven token with real utility.',
  },
  {
    icoId: '3',
    creatorWallet: '0x5555...7777',
    tokenName: 'PumpToken',
    tokenSymbol: 'PUMP',
    targetAmount: 2000000,
    raisedAmount: 2000000,
    startDate: '2024-01-01',
    endDate: '2024-01-31',
    status: 'completed',
    description: 'The native token of PumpPalace ecosystem.',
  },
];

export const mockStakingTiers: StakingTier[] = [
  {
    tierId: '1',
    icoId: '1',
    tierName: 'Bronze Degen',
    minStakedAmount: 1000,
    lockDurationDays: 7,
    benefitDescription: '5% bonus allocation',
  },
  {
    tierId: '2',
    icoId: '1',
    tierName: 'Silver Degen',
    minStakedAmount: 5000,
    lockDurationDays: 30,
    benefitDescription: '15% bonus allocation + Early access',
  },
  {
    tierId: '3',
    icoId: '1',
    tierName: 'Gold Degen',
    minStakedAmount: 10000,
    lockDurationDays: 90,
    benefitDescription: '25% bonus allocation + VIP perks',
  },
];

export const mockContributions: Contribution[] = [
  {
    contributionId: '1',
    icoId: '1',
    contributorWallet: '0xabcd...efgh',
    amount: 1000,
    tokenType: 'USDC',
    transactionHash: '0x123...456',
    timestamp: '2024-01-16T10:00:00Z',
  },
];