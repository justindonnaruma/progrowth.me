import type { PolicyRecommendation } from '$lib/types';

export const policyRecommendations: PolicyRecommendation[] = [
  {
    id: 'policy-001',
    title: 'Raise the Standard Deduction to Match Federal Levels',
    summary: 'Increase Maine\'s standard deduction from $14,600 to $20,000 for single filers and $40,000 for married couples to provide immediate tax relief to low and middle-income families.',
    category: 'tax_reform',
    impact: {
      economicImpact: 65,
      budgetImpact: -180,
      affectedPopulation: 'All Maine taxpayers, especially those earning under $50,000',
      timelineToImpact: '1-2 years',
      confidenceLevel: 'high',
    },
    supportingData: [
      {
        source: 'Maine Revenue Services',
        description: 'Current tax burden analysis by income bracket',
        lastUpdated: '2024-01-15',
      },
      {
        source: 'Tax Foundation',
        url: 'https://taxfoundation.org',
        description: 'State tax competitiveness rankings',
        lastUpdated: '2024-03-01',
      },
    ],
    status: 'proposed',
    sponsors: ['Sen. Eric Brakey', 'Rep. Laurel Libby'],
  },
  {
    id: 'policy-002',
    title: 'Streamlined Business Permitting Process',
    summary: 'Create a one-stop digital portal for business permits and reduce approval times from 90 days to 30 days for most business types.',
    category: 'business_regulation',
    impact: {
      economicImpact: 45,
      budgetImpact: -5,
      affectedPopulation: 'Small business owners and entrepreneurs',
      timelineToImpact: '6-12 months',
      confidenceLevel: 'medium',
    },
    supportingData: [
      {
        source: 'Maine Secretary of State',
        description: 'Business formation and permit processing data',
        lastUpdated: '2024-02-28',
      },
    ],
    status: 'in_progress',
    sponsors: ['Rep. Amy Arata'],
  },
  {
    id: 'policy-003',
    title: 'Expand Education Savings Account Program',
    summary: 'Allow families to use state education funds for approved private schools, tutoring, and educational materials, giving parents more control over their children\'s education.',
    category: 'education',
    impact: {
      economicImpact: 30,
      budgetImpact: -25,
      affectedPopulation: 'K-12 students and their families',
      timelineToImpact: '1-2 years',
      confidenceLevel: 'medium',
    },
    supportingData: [
      {
        source: 'Maine Department of Education',
        description: 'School choice participation and outcomes data',
        lastUpdated: '2024-03-15',
      },
    ],
    status: 'proposed',
    sponsors: ['Sen. Rick Bennett'],
  },
  {
    id: 'policy-004',
    title: 'Zoning Reform for Housing Development',
    summary: 'Allow by-right development of accessory dwelling units (ADUs) and reduce minimum lot sizes in residential areas to increase housing supply.',
    category: 'housing',
    impact: {
      economicImpact: 55,
      budgetImpact: 0,
      affectedPopulation: 'Renters, first-time homebuyers, and property owners',
      timelineToImpact: '2-5 years',
      confidenceLevel: 'high',
    },
    supportingData: [
      {
        source: 'MaineHousing',
        description: 'Housing affordability and availability analysis',
        lastUpdated: '2024-04-01',
      },
      {
        source: 'National Association of Realtors',
        description: 'Housing market trends in Maine',
        lastUpdated: '2024-03-01',
      },
    ],
    status: 'proposed',
    sponsors: ['Rep. Amy Arata', 'Rep. Billy Bob Faulkingham'],
  },
  {
    id: 'policy-005',
    title: 'Healthcare Cost Transparency Act',
    summary: 'Require healthcare providers and insurers to publish prices for common procedures, enabling consumers to make informed decisions and promoting competition.',
    category: 'healthcare',
    impact: {
      economicImpact: 35,
      budgetImpact: -2,
      affectedPopulation: 'All Maine healthcare consumers',
      timelineToImpact: '1-2 years',
      confidenceLevel: 'medium',
    },
    supportingData: [
      {
        source: 'Maine Health Data Organization',
        description: 'Healthcare pricing variation analysis',
        lastUpdated: '2024-02-15',
      },
    ],
    status: 'in_progress',
  },
  {
    id: 'policy-006',
    title: 'Property Tax Relief for Seniors',
    summary: 'Freeze property tax assessments for seniors over 65 with household income below $50,000, preventing displacement from rising property values.',
    category: 'tax_reform',
    impact: {
      economicImpact: 25,
      budgetImpact: -45,
      affectedPopulation: 'Senior homeowners on fixed incomes',
      timelineToImpact: 'Immediate',
      confidenceLevel: 'high',
    },
    supportingData: [
      {
        source: 'Maine Revenue Services',
        description: 'Property tax burden by age and income',
        lastUpdated: '2024-01-30',
      },
    ],
    status: 'proposed',
  },
  {
    id: 'policy-007',
    title: 'Workforce Development Tax Credit',
    summary: 'Provide tax credits to employers who invest in employee training and skill development, addressing the worker shortage in key industries.',
    category: 'workforce',
    impact: {
      economicImpact: 50,
      budgetImpact: -30,
      affectedPopulation: 'Employers and workers seeking skills training',
      timelineToImpact: '1-3 years',
      confidenceLevel: 'medium',
    },
    supportingData: [
      {
        source: 'Maine Department of Labor',
        description: 'Workforce skills gap analysis',
        lastUpdated: '2024-03-20',
      },
    ],
    status: 'proposed',
  },
  {
    id: 'policy-008',
    title: 'Energy Cost Reduction Initiative',
    summary: 'Streamline permitting for energy projects and remove barriers to energy choice, reducing electricity costs for businesses and residents.',
    category: 'infrastructure',
    impact: {
      economicImpact: 40,
      budgetImpact: 0,
      affectedPopulation: 'All Maine energy consumers',
      timelineToImpact: '2-4 years',
      confidenceLevel: 'low',
    },
    supportingData: [
      {
        source: 'Maine Public Utilities Commission',
        description: 'Energy pricing and regulatory analysis',
        lastUpdated: '2024-04-10',
      },
    ],
    status: 'proposed',
  },
];

export function getPolicyById(id: string): PolicyRecommendation | undefined {
  return policyRecommendations.find((p) => p.id === id);
}

export function getPoliciesByCategory(category: string): PolicyRecommendation[] {
  return policyRecommendations.filter((p) => p.category === category);
}

export function getPoliciesByStatus(status: PolicyRecommendation['status']): PolicyRecommendation[] {
  return policyRecommendations.filter((p) => p.status === status);
}

export function getHighImpactPolicies(threshold = 40): PolicyRecommendation[] {
  return policyRecommendations.filter((p) => p.impact.economicImpact >= threshold);
}
