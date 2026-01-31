import type { Legislator } from '$lib/types';

export const legislators: Legislator[] = [
  {
    id: 'leg-001',
    name: 'Sen. Troy Jackson',
    party: 'Democrat',
    chamber: 'Senate',
    district: 'District 1',
    county: 'Aroostook',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Appropriations and Financial Affairs'],
    votingRecord: {
      totalVotes: 245,
      proGrowthVotes: 98,
      antiGrowthVotes: 112,
      abstentions: 35,
      keyVotes: [
        {
          billId: 'LD-1234',
          billTitle: 'An Act to Reduce Income Tax Burden',
          vote: 'no',
          date: '2024-04-15',
          isProGrowth: false,
          category: 'tax_reform',
        },
      ],
    },
    growthScore: {
      overall: 42,
      taxPolicy: 35,
      businessRegulation: 45,
      educationPolicy: 55,
      housingPolicy: 40,
      fiscalResponsibility: 38,
      trend: 'stable',
    },
  },
  {
    id: 'leg-002',
    name: 'Sen. Nicole Grohoski',
    party: 'Democrat',
    chamber: 'Senate',
    district: 'District 7',
    county: 'Hancock',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Energy, Utilities and Technology', 'Environment and Natural Resources'],
    votingRecord: {
      totalVotes: 238,
      proGrowthVotes: 85,
      antiGrowthVotes: 125,
      abstentions: 28,
      keyVotes: [
        {
          billId: 'LD-2345',
          billTitle: 'An Act to Support Small Business Tax Credits',
          vote: 'yes',
          date: '2024-03-22',
          isProGrowth: true,
          category: 'business_regulation',
        },
      ],
    },
    growthScore: {
      overall: 38,
      taxPolicy: 32,
      businessRegulation: 48,
      educationPolicy: 52,
      housingPolicy: 35,
      fiscalResponsibility: 30,
      trend: 'declining',
    },
  },
  {
    id: 'leg-003',
    name: 'Sen. Eric Brakey',
    party: 'Republican',
    chamber: 'Senate',
    district: 'District 20',
    county: 'Androscoggin',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Health and Human Services', 'Criminal Justice and Public Safety'],
    votingRecord: {
      totalVotes: 242,
      proGrowthVotes: 195,
      antiGrowthVotes: 32,
      abstentions: 15,
      keyVotes: [
        {
          billId: 'LD-1234',
          billTitle: 'An Act to Reduce Income Tax Burden',
          vote: 'yes',
          date: '2024-04-15',
          isProGrowth: true,
          category: 'tax_reform',
        },
      ],
    },
    growthScore: {
      overall: 85,
      taxPolicy: 92,
      businessRegulation: 88,
      educationPolicy: 75,
      housingPolicy: 82,
      fiscalResponsibility: 90,
      trend: 'improving',
    },
  },
  {
    id: 'leg-004',
    name: 'Rep. Billy Bob Faulkingham',
    party: 'Republican',
    chamber: 'House',
    district: 'District 136',
    county: 'Hancock',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Marine Resources'],
    votingRecord: {
      totalVotes: 235,
      proGrowthVotes: 188,
      antiGrowthVotes: 35,
      abstentions: 12,
      keyVotes: [
        {
          billId: 'LD-3456',
          billTitle: 'An Act to Reduce Regulations on Fisheries',
          vote: 'yes',
          date: '2024-02-28',
          isProGrowth: true,
          category: 'business_regulation',
        },
      ],
    },
    growthScore: {
      overall: 82,
      taxPolicy: 88,
      businessRegulation: 90,
      educationPolicy: 70,
      housingPolicy: 78,
      fiscalResponsibility: 85,
      trend: 'stable',
    },
  },
  {
    id: 'leg-005',
    name: 'Rep. Rachel Talbot Ross',
    party: 'Democrat',
    chamber: 'House',
    district: 'District 40',
    county: 'Cumberland',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Judiciary'],
    votingRecord: {
      totalVotes: 240,
      proGrowthVotes: 72,
      antiGrowthVotes: 145,
      abstentions: 23,
      keyVotes: [
        {
          billId: 'LD-4567',
          billTitle: 'An Act to Increase Minimum Wage',
          vote: 'yes',
          date: '2024-03-15',
          isProGrowth: false,
          category: 'business_regulation',
        },
      ],
    },
    growthScore: {
      overall: 32,
      taxPolicy: 25,
      businessRegulation: 28,
      educationPolicy: 45,
      housingPolicy: 38,
      fiscalResponsibility: 28,
      trend: 'stable',
    },
  },
  {
    id: 'leg-006',
    name: 'Sen. Rick Bennett',
    party: 'Republican',
    chamber: 'Senate',
    district: 'District 24',
    county: 'Oxford',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Education and Cultural Affairs'],
    votingRecord: {
      totalVotes: 238,
      proGrowthVotes: 178,
      antiGrowthVotes: 45,
      abstentions: 15,
      keyVotes: [
        {
          billId: 'LD-5678',
          billTitle: 'An Act to Expand School Choice',
          vote: 'yes',
          date: '2024-04-02',
          isProGrowth: true,
          category: 'education',
        },
      ],
    },
    growthScore: {
      overall: 78,
      taxPolicy: 82,
      businessRegulation: 75,
      educationPolicy: 88,
      housingPolicy: 72,
      fiscalResponsibility: 80,
      trend: 'improving',
    },
  },
  {
    id: 'leg-007',
    name: 'Rep. Amy Arata',
    party: 'Republican',
    chamber: 'House',
    district: 'District 2',
    county: 'Cumberland',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['Labor and Housing'],
    votingRecord: {
      totalVotes: 230,
      proGrowthVotes: 175,
      antiGrowthVotes: 42,
      abstentions: 13,
      keyVotes: [
        {
          billId: 'LD-6789',
          billTitle: 'An Act to Streamline Housing Permits',
          vote: 'yes',
          date: '2024-03-28',
          isProGrowth: true,
          category: 'housing',
        },
      ],
    },
    growthScore: {
      overall: 80,
      taxPolicy: 85,
      businessRegulation: 78,
      educationPolicy: 72,
      housingPolicy: 90,
      fiscalResponsibility: 82,
      trend: 'stable',
    },
  },
  {
    id: 'leg-008',
    name: 'Rep. Laurel Libby',
    party: 'Republican',
    chamber: 'House',
    district: 'District 66',
    county: 'Androscoggin',
    termStart: '2022-12-07',
    termEnd: '2024-12-04',
    committees: ['State and Local Government'],
    votingRecord: {
      totalVotes: 228,
      proGrowthVotes: 190,
      antiGrowthVotes: 28,
      abstentions: 10,
      keyVotes: [
        {
          billId: 'LD-7890',
          billTitle: 'An Act to Reduce State Spending',
          vote: 'yes',
          date: '2024-04-10',
          isProGrowth: true,
          category: 'fiscal',
        },
      ],
    },
    growthScore: {
      overall: 88,
      taxPolicy: 92,
      businessRegulation: 85,
      educationPolicy: 80,
      housingPolicy: 85,
      fiscalResponsibility: 95,
      trend: 'improving',
    },
  },
];

export function getLegislatorById(id: string): Legislator | undefined {
  return legislators.find((leg) => leg.id === id);
}

export function getLegislatorsByParty(party: Legislator['party']): Legislator[] {
  return legislators.filter((leg) => leg.party === party);
}

export function getLegislatorsByChamber(chamber: Legislator['chamber']): Legislator[] {
  return legislators.filter((leg) => leg.chamber === chamber);
}

export function getTopPerformers(limit = 5): Legislator[] {
  return [...legislators]
    .sort((a, b) => b.growthScore.overall - a.growthScore.overall)
    .slice(0, limit);
}

export function getBottomPerformers(limit = 5): Legislator[] {
  return [...legislators]
    .sort((a, b) => a.growthScore.overall - b.growthScore.overall)
    .slice(0, limit);
}

export function getAverageScoreByParty(): Record<string, number> {
  const partyScores: Record<string, { total: number; count: number }> = {};

  for (const leg of legislators) {
    if (!partyScores[leg.party]) {
      partyScores[leg.party] = { total: 0, count: 0 };
    }
    partyScores[leg.party].total += leg.growthScore.overall;
    partyScores[leg.party].count += 1;
  }

  const averages: Record<string, number> = {};
  for (const [party, data] of Object.entries(partyScores)) {
    averages[party] = Math.round(data.total / data.count);
  }

  return averages;
}
