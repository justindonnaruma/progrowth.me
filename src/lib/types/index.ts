// Poll and Survey Types
export interface Poll {
  id: string;
  title: string;
  description: string;
  questions: PollQuestion[];
  status: 'draft' | 'active' | 'closed';
  createdAt: string;
  closesAt?: string;
  totalResponses: number;
  category: PollCategory;
}

export interface PollQuestion {
  id: string;
  text: string;
  type: 'multiple_choice' | 'rating' | 'open_ended' | 'ranking';
  options?: string[];
  required: boolean;
}

export interface PollResponse {
  pollId: string;
  respondentId: string;
  answers: Record<string, string | number | string[]>;
  submittedAt: string;
  county?: string;
  demographics?: Demographics;
}

export type PollCategory =
  | 'taxation'
  | 'education'
  | 'healthcare'
  | 'housing'
  | 'business'
  | 'environment'
  | 'infrastructure'
  | 'general';

export interface Demographics {
  ageRange?: string;
  county?: string;
  employmentStatus?: string;
  politicalLeaning?: string;
}

// Legislator Types
export interface Legislator {
  id: string;
  name: string;
  party: 'Democrat' | 'Republican' | 'Independent' | 'Green';
  chamber: 'Senate' | 'House';
  district: string;
  county: string;
  imageUrl?: string;
  contactEmail?: string;
  website?: string;
  termStart: string;
  termEnd: string;
  committees: string[];
  votingRecord: VotingRecord;
  growthScore: GrowthScore;
}

export interface VotingRecord {
  totalVotes: number;
  proGrowthVotes: number;
  antiGrowthVotes: number;
  abstentions: number;
  keyVotes: KeyVote[];
}

export interface KeyVote {
  billId: string;
  billTitle: string;
  vote: 'yes' | 'no' | 'abstain' | 'absent';
  date: string;
  isProGrowth: boolean;
  category: PolicyCategory;
}

export interface GrowthScore {
  overall: number;
  taxPolicy: number;
  businessRegulation: number;
  educationPolicy: number;
  housingPolicy: number;
  fiscalResponsibility: number;
  trend: 'improving' | 'declining' | 'stable';
}

// Policy Types
export type PolicyCategory =
  | 'tax_reform'
  | 'business_regulation'
  | 'education'
  | 'housing'
  | 'healthcare'
  | 'infrastructure'
  | 'workforce'
  | 'fiscal';

export interface PolicyRecommendation {
  id: string;
  title: string;
  summary: string;
  category: PolicyCategory;
  impact: ImpactAssessment;
  supportingData: DataReference[];
  status: 'proposed' | 'in_progress' | 'enacted' | 'rejected';
  sponsors?: string[];
}

export interface ImpactAssessment {
  economicImpact: number; // -100 to 100
  budgetImpact: number; // in millions
  affectedPopulation: string;
  timelineToImpact: string;
  confidenceLevel: 'high' | 'medium' | 'low';
}

export interface DataReference {
  source: string;
  url?: string;
  description: string;
  lastUpdated: string;
}

// Data Source Types
export interface DataSource {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  lastUpdated: string;
  updateFrequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual';
}

export interface MaineDataPoint {
  metric: string;
  value: number;
  unit: string;
  date: string;
  source: string;
  comparison?: {
    nationalAverage?: number;
    newEnglandAverage?: number;
    previousYear?: number;
  };
}

// Growth Metrics Baseline Types
export interface GrowthMetricsBaseline {
  id: string;
  name: string;
  description: string;
  metrics: BaselineMetric[];
  createdAt: string;
  updatedAt: string;
}

export interface BaselineMetric {
  id: string;
  name: string;
  category: PolicyCategory;
  weight: number;
  currentValue: number;
  targetValue: number;
  unit: string;
  direction: 'higher_is_better' | 'lower_is_better';
  source: string;
}

// Analysis Types
export interface AnalysisResult {
  id: string;
  type: 'poll' | 'legislator' | 'policy' | 'trend';
  title: string;
  summary: string;
  data: Record<string, unknown>;
  insights: string[];
  createdAt: string;
}

// Chart Data Types
export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface TimeSeriesDataPoint {
  date: string;
  value: number;
  label?: string;
}
