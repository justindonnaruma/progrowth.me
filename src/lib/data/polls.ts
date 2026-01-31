import type { Poll } from '$lib/types';

export const polls: Poll[] = [
  {
    id: 'poll-001',
    title: 'Maine Tax Policy Survey 2024',
    description:
      'Help us understand how Maine\'s tax policies affect you and your family. Your input will inform our policy recommendations.',
    questions: [
      {
        id: 'q1',
        text: 'How would you rate the current state income tax burden on your household?',
        type: 'rating',
        options: ['1 - Very Low', '2 - Low', '3 - Moderate', '4 - High', '5 - Very High'],
        required: true,
      },
      {
        id: 'q2',
        text: 'Which tax reform would most benefit your family?',
        type: 'multiple_choice',
        options: [
          'Increase standard deduction',
          'Lower base tax rate',
          'Expand earned income tax credit',
          'Reduce property taxes',
          'No change needed',
        ],
        required: true,
      },
      {
        id: 'q3',
        text: 'Do you believe Maine\'s tax system is fair to low-income residents?',
        type: 'multiple_choice',
        options: ['Yes', 'No', 'Unsure'],
        required: true,
      },
      {
        id: 'q4',
        text: 'What additional thoughts do you have about Maine\'s tax system?',
        type: 'open_ended',
        required: false,
      },
    ],
    status: 'active',
    createdAt: '2024-01-15T00:00:00Z',
    closesAt: '2024-06-30T23:59:59Z',
    totalResponses: 1247,
    category: 'taxation',
  },
  {
    id: 'poll-002',
    title: 'Small Business Climate Assessment',
    description:
      'We want to hear from Maine business owners about the challenges and opportunities they face.',
    questions: [
      {
        id: 'q1',
        text: 'How many employees does your business have?',
        type: 'multiple_choice',
        options: ['1-5', '6-20', '21-50', '51-100', '100+'],
        required: true,
      },
      {
        id: 'q2',
        text: 'What is the biggest challenge facing your business?',
        type: 'multiple_choice',
        options: [
          'Regulatory compliance',
          'Finding qualified workers',
          'Healthcare costs',
          'Taxes and fees',
          'Access to capital',
          'Energy costs',
        ],
        required: true,
      },
      {
        id: 'q3',
        text: 'How has Maine\'s business climate changed in the past year?',
        type: 'multiple_choice',
        options: ['Improved significantly', 'Improved slightly', 'Stayed the same', 'Declined slightly', 'Declined significantly'],
        required: true,
      },
      {
        id: 'q4',
        text: 'Rate your confidence in Maine\'s economic future:',
        type: 'rating',
        options: ['1 - Very Low', '2 - Low', '3 - Neutral', '4 - High', '5 - Very High'],
        required: true,
      },
    ],
    status: 'active',
    createdAt: '2024-02-01T00:00:00Z',
    closesAt: '2024-07-31T23:59:59Z',
    totalResponses: 423,
    category: 'business',
  },
  {
    id: 'poll-003',
    title: 'Education Quality and School Choice',
    description:
      'Share your views on Maine\'s education system and school choice policies.',
    questions: [
      {
        id: 'q1',
        text: 'Do you have children in Maine schools?',
        type: 'multiple_choice',
        options: ['Yes - Public School', 'Yes - Private School', 'Yes - Homeschool', 'No'],
        required: true,
      },
      {
        id: 'q2',
        text: 'How would you rate the quality of public education in your area?',
        type: 'rating',
        options: ['1 - Poor', '2 - Below Average', '3 - Average', '4 - Good', '5 - Excellent'],
        required: true,
      },
      {
        id: 'q3',
        text: 'Do you support expanding school choice options in Maine?',
        type: 'multiple_choice',
        options: ['Strongly Support', 'Support', 'Neutral', 'Oppose', 'Strongly Oppose'],
        required: true,
      },
      {
        id: 'q4',
        text: 'Which education issue is most important to you?',
        type: 'ranking',
        options: [
          'Teacher quality',
          'School funding',
          'Curriculum content',
          'Class sizes',
          'School safety',
          'Extracurricular programs',
        ],
        required: true,
      },
    ],
    status: 'active',
    createdAt: '2024-03-01T00:00:00Z',
    closesAt: '2024-08-31T23:59:59Z',
    totalResponses: 892,
    category: 'education',
  },
  {
    id: 'poll-004',
    title: 'Housing Affordability Crisis',
    description:
      'Tell us how housing costs are affecting your life and what solutions you support.',
    questions: [
      {
        id: 'q1',
        text: 'What percentage of your income goes toward housing costs?',
        type: 'multiple_choice',
        options: ['Less than 20%', '20-30%', '30-40%', '40-50%', 'More than 50%'],
        required: true,
      },
      {
        id: 'q2',
        text: 'Do you own or rent your home?',
        type: 'multiple_choice',
        options: ['Own', 'Rent', 'Live with family/friends', 'Other'],
        required: true,
      },
      {
        id: 'q3',
        text: 'What solution would most help the housing crisis?',
        type: 'multiple_choice',
        options: [
          'Reduce zoning restrictions',
          'Increase housing subsidies',
          'Tax incentives for builders',
          'Rent control',
          'More public housing',
        ],
        required: true,
      },
    ],
    status: 'closed',
    createdAt: '2023-09-01T00:00:00Z',
    closesAt: '2024-01-31T23:59:59Z',
    totalResponses: 2156,
    category: 'housing',
  },
];

// Simulated poll responses aggregation
export const pollResults: Record<string, Record<string, Record<string, number>>> = {
  'poll-001': {
    q1: {
      '1 - Very Low': 45,
      '2 - Low': 112,
      '3 - Moderate': 298,
      '4 - High': 489,
      '5 - Very High': 303,
    },
    q2: {
      'Increase standard deduction': 412,
      'Lower base tax rate': 356,
      'Expand earned income tax credit': 189,
      'Reduce property taxes': 245,
      'No change needed': 45,
    },
    q3: {
      Yes: 178,
      No: 892,
      Unsure: 177,
    },
  },
  'poll-002': {
    q1: {
      '1-5': 189,
      '6-20': 134,
      '21-50': 56,
      '51-100': 28,
      '100+': 16,
    },
    q2: {
      'Regulatory compliance': 78,
      'Finding qualified workers': 145,
      'Healthcare costs': 89,
      'Taxes and fees': 67,
      'Access to capital': 24,
      'Energy costs': 20,
    },
    q3: {
      'Improved significantly': 23,
      'Improved slightly': 67,
      'Stayed the same': 112,
      'Declined slightly': 145,
      'Declined significantly': 76,
    },
    q4: {
      '1 - Very Low': 56,
      '2 - Low': 98,
      '3 - Neutral': 134,
      '4 - High': 89,
      '5 - Very High': 46,
    },
  },
  'poll-003': {
    q1: {
      'Yes - Public School': 512,
      'Yes - Private School': 89,
      'Yes - Homeschool': 67,
      No: 224,
    },
    q2: {
      '1 - Poor': 89,
      '2 - Below Average': 156,
      '3 - Average': 312,
      '4 - Good': 245,
      '5 - Excellent': 90,
    },
    q3: {
      'Strongly Support': 245,
      Support: 289,
      Neutral: 178,
      Oppose: 112,
      'Strongly Oppose': 68,
    },
  },
  'poll-004': {
    q1: {
      'Less than 20%': 312,
      '20-30%': 534,
      '30-40%': 678,
      '40-50%': 398,
      'More than 50%': 234,
    },
    q2: {
      Own: 934,
      Rent: 878,
      'Live with family/friends': 256,
      Other: 88,
    },
    q3: {
      'Reduce zoning restrictions': 456,
      'Increase housing subsidies': 378,
      'Tax incentives for builders': 534,
      'Rent control': 412,
      'More public housing': 376,
    },
  },
};

export function getPollById(id: string): Poll | undefined {
  return polls.find((poll) => poll.id === id);
}

export function getActivePolls(): Poll[] {
  return polls.filter((poll) => poll.status === 'active');
}

export function getClosedPolls(): Poll[] {
  return polls.filter((poll) => poll.status === 'closed');
}

export function getPollResults(pollId: string): Record<string, Record<string, number>> | undefined {
  return pollResults[pollId];
}

export function getPollsByCategory(category: string): Poll[] {
  return polls.filter((poll) => poll.category === category);
}
