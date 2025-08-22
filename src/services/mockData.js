// Mock data for development - replace with real API calls

export const mockICOs = [
  {
    icoId: '1',
    creatorWallet: '0x1234...5678',
    tokenName: 'DegenCoin',
    tokenSymbol: 'DEGEN',
    targetAmount: 100000,
    currentRaised: 75000,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-02-01'),
    status: 'active',
    escrowContractAddress: '0xabcd...efgh',
    tokenContractAddress: '0x9876...5432',
    description: 'The ultimate degen token for the next bull run',
    stakingTiers: [
      {
        tierId: '1',
        tierName: 'Bronze Degen',
        minStakedAmount: 1000,
        lockDurationDays: 7,
        benefitDescription: 'Early access to token distribution'
      },
      {
        tierId: '2',
        tierName: 'Silver Degen',
        minStakedAmount: 5000,
        lockDurationDays: 30,
        benefitDescription: '10% bonus tokens + Early access'
      },
      {
        tierId: '3',
        tierName: 'Gold Degen',
        minStakedAmount: 10000,
        lockDurationDays: 90,
        benefitDescription: '25% bonus tokens + VIP Discord access'
      }
    ]
  },
  {
    icoId: '2',
    creatorWallet: '0x2345...6789',
    tokenName: 'MoonShot',
    tokenSymbol: 'MOON',
    targetAmount: 250000,
    currentRaised: 180000,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-02-15'),
    status: 'active',
    escrowContractAddress: '0xbcde...fghi',
    tokenContractAddress: '0x8765...4321',
    description: 'Going to the moon with innovative DeFi mechanics',
    stakingTiers: [
      {
        tierId: '4',
        tierName: 'Lunar Explorer',
        minStakedAmount: 2000,
        lockDurationDays: 14,
        benefitDescription: 'Exclusive NFT drop'
      },
      {
        tierId: '5',
        tierName: 'Moon Walker',
        minStakedAmount: 8000,
        lockDurationDays: 60,
        benefitDescription: '15% bonus + Governance rights'
      }
    ]
  }
];

export const mockUserStakings = [
  {
    stakingId: '1',
    userId: 'user1',
    tierId: '1',
    amount: 1500,
    stakedAt: new Date('2024-01-10'),
    lockedUntil: new Date('2024-01-17'),
    transactionHash: '0xhash1...',
    tierName: 'Bronze Degen',
    tokenSymbol: 'DEGEN'
  },
  {
    stakingId: '2',
    userId: 'user1',
    tierId: '4',
    amount: 3000,
    stakedAt: new Date('2024-01-20'),
    lockedUntil: new Date('2024-02-03'),
    transactionHash: '0xhash2...',
    tierName: 'Lunar Explorer',
    tokenSymbol: 'MOON'
  }
];

export const mockUserContributions = [
  {
    contributionId: '1',
    icoId: '1',
    contributorWallet: '0xuser...wallet',
    amount: 1000,
    tokenType: 'USDC',
    transactionHash: '0xcontrib1...',
    timestamp: new Date('2024-01-12')
  },
  {
    contributionId: '2',
    icoId: '2',
    contributorWallet: '0xuser...wallet',
    amount: 2500,
    tokenType: 'USDC',
    transactionHash: '0xcontrib2...',
    timestamp: new Date('2024-01-22')
  }
];

// Mock API functions
export const fetchICOs = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockICOs;
};

export const fetchICOById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockICOs.find(ico => ico.icoId === id);
};

export const fetchUserStakings = async (userWallet) => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockUserStakings;
};

export const fetchUserContributions = async (userWallet) => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockUserContributions;
};

export const fetchUserPumpBalance = async (userWallet) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return 7500;
};