import type { MaineDataPoint, DataSource, GrowthMetricsBaseline } from '$lib/types';

export const dataSources: DataSource[] = [
  {
    id: 'ds-001',
    name: 'Maine Open Data Portal',
    url: 'https://data.maine.gov',
    category: 'Government',
    description: 'Official open data portal for the State of Maine with datasets on demographics, economy, health, and more.',
    lastUpdated: '2024-05-01',
    updateFrequency: 'daily',
  },
  {
    id: 'ds-002',
    name: 'US Census Bureau - Maine',
    url: 'https://data.census.gov',
    category: 'Demographics',
    description: 'Population, housing, and economic data from the US Census Bureau.',
    lastUpdated: '2024-04-15',
    updateFrequency: 'annual',
  },
  {
    id: 'ds-003',
    name: 'Bureau of Labor Statistics - Maine',
    url: 'https://www.bls.gov/regions/new-england/maine.htm',
    category: 'Employment',
    description: 'Employment, wages, and labor market data for Maine.',
    lastUpdated: '2024-05-10',
    updateFrequency: 'monthly',
  },
  {
    id: 'ds-004',
    name: 'Maine Revenue Services',
    url: 'https://www.maine.gov/revenue/',
    category: 'Taxation',
    description: 'Tax collection data, revenue statistics, and fiscal information.',
    lastUpdated: '2024-04-30',
    updateFrequency: 'quarterly',
  },
  {
    id: 'ds-005',
    name: 'Federal Reserve Economic Data',
    url: 'https://fred.stlouisfed.org',
    category: 'Economic',
    description: 'Economic time series data including GDP, inflation, and employment.',
    lastUpdated: '2024-05-12',
    updateFrequency: 'weekly',
  },
  {
    id: 'ds-006',
    name: 'Maine Department of Education',
    url: 'https://www.maine.gov/doe/',
    category: 'Education',
    description: 'School performance, enrollment, and educational outcomes data.',
    lastUpdated: '2024-03-01',
    updateFrequency: 'annual',
  },
];

export const maineDataPoints: MaineDataPoint[] = [
  {
    metric: 'Population',
    value: 1385340,
    unit: 'people',
    date: '2024-01-01',
    source: 'US Census Bureau',
    comparison: {
      previousYear: 1372247,
    },
  },
  {
    metric: 'Median Household Income',
    value: 64767,
    unit: 'USD',
    date: '2023-12-31',
    source: 'US Census Bureau',
    comparison: {
      nationalAverage: 74580,
      newEnglandAverage: 82341,
      previousYear: 61832,
    },
  },
  {
    metric: 'Unemployment Rate',
    value: 3.2,
    unit: '%',
    date: '2024-04-01',
    source: 'Bureau of Labor Statistics',
    comparison: {
      nationalAverage: 3.8,
      newEnglandAverage: 3.1,
      previousYear: 3.5,
    },
  },
  {
    metric: 'State Income Tax Revenue',
    value: 2.1,
    unit: 'billion USD',
    date: '2023-12-31',
    source: 'Maine Revenue Services',
    comparison: {
      previousYear: 1.95,
    },
  },
  {
    metric: 'Top Income Tax Rate',
    value: 7.15,
    unit: '%',
    date: '2024-01-01',
    source: 'Maine Revenue Services',
    comparison: {
      nationalAverage: 4.89,
    },
  },
  {
    metric: 'Standard Deduction (Single)',
    value: 14600,
    unit: 'USD',
    date: '2024-01-01',
    source: 'Maine Revenue Services',
    comparison: {
      nationalAverage: 13850,
    },
  },
  {
    metric: 'Poverty Rate',
    value: 11.2,
    unit: '%',
    date: '2023-12-31',
    source: 'US Census Bureau',
    comparison: {
      nationalAverage: 11.5,
      newEnglandAverage: 9.8,
      previousYear: 12.1,
    },
  },
  {
    metric: 'GDP Growth Rate',
    value: 2.1,
    unit: '%',
    date: '2023-12-31',
    source: 'Bureau of Economic Analysis',
    comparison: {
      nationalAverage: 2.5,
      newEnglandAverage: 2.3,
      previousYear: 1.8,
    },
  },
  {
    metric: 'Business Starts',
    value: 4523,
    unit: 'new businesses',
    date: '2023-12-31',
    source: 'Maine Secretary of State',
    comparison: {
      previousYear: 4234,
    },
  },
  {
    metric: 'Housing Affordability Index',
    value: 68,
    unit: 'index (100 = affordable)',
    date: '2024-03-01',
    source: 'National Association of Realtors',
    comparison: {
      nationalAverage: 92,
      previousYear: 75,
    },
  },
  {
    metric: 'Median Home Price',
    value: 385000,
    unit: 'USD',
    date: '2024-03-01',
    source: 'Maine Listings',
    comparison: {
      nationalAverage: 412000,
      previousYear: 355000,
    },
  },
  {
    metric: 'High School Graduation Rate',
    value: 87.5,
    unit: '%',
    date: '2023-06-01',
    source: 'Maine Department of Education',
    comparison: {
      nationalAverage: 85.3,
      previousYear: 86.8,
    },
  },
  {
    metric: 'Labor Force Participation',
    value: 60.2,
    unit: '%',
    date: '2024-04-01',
    source: 'Bureau of Labor Statistics',
    comparison: {
      nationalAverage: 62.5,
      previousYear: 59.8,
    },
  },
  {
    metric: 'Median Age',
    value: 44.8,
    unit: 'years',
    date: '2024-01-01',
    source: 'US Census Bureau',
    comparison: {
      nationalAverage: 38.9,
    },
  },
  {
    metric: 'Property Tax Rate (per $1000)',
    value: 18.52,
    unit: 'USD',
    date: '2023-12-31',
    source: 'Maine Revenue Services',
    comparison: {
      nationalAverage: 10.89,
    },
  },
];

export const growthMetricsBaseline: GrowthMetricsBaseline = {
  id: 'baseline-001',
  name: 'Pro Growth Maine Standard Baseline',
  description: 'A comprehensive framework for measuring growth-oriented policy outcomes in Maine',
  createdAt: '2024-01-01',
  updatedAt: '2024-05-01',
  metrics: [
    {
      id: 'bm-001',
      name: 'State Income Tax Burden',
      category: 'tax_reform',
      weight: 15,
      currentValue: 7.15,
      targetValue: 5.0,
      unit: '%',
      direction: 'lower_is_better',
      source: 'Maine Revenue Services',
    },
    {
      id: 'bm-002',
      name: 'Standard Deduction',
      category: 'tax_reform',
      weight: 10,
      currentValue: 14600,
      targetValue: 20000,
      unit: 'USD',
      direction: 'higher_is_better',
      source: 'Maine Revenue Services',
    },
    {
      id: 'bm-003',
      name: 'Business Formation Rate',
      category: 'business_regulation',
      weight: 12,
      currentValue: 4523,
      targetValue: 6000,
      unit: 'new businesses/year',
      direction: 'higher_is_better',
      source: 'Maine Secretary of State',
    },
    {
      id: 'bm-004',
      name: 'Regulatory Burden Score',
      category: 'business_regulation',
      weight: 10,
      currentValue: 65,
      targetValue: 40,
      unit: 'index (lower = less burden)',
      direction: 'lower_is_better',
      source: 'Mercatus Center',
    },
    {
      id: 'bm-005',
      name: 'GDP Growth Rate',
      category: 'fiscal',
      weight: 15,
      currentValue: 2.1,
      targetValue: 3.5,
      unit: '%',
      direction: 'higher_is_better',
      source: 'Bureau of Economic Analysis',
    },
    {
      id: 'bm-006',
      name: 'Labor Force Participation',
      category: 'workforce',
      weight: 10,
      currentValue: 60.2,
      targetValue: 65.0,
      unit: '%',
      direction: 'higher_is_better',
      source: 'Bureau of Labor Statistics',
    },
    {
      id: 'bm-007',
      name: 'Housing Affordability Index',
      category: 'housing',
      weight: 10,
      currentValue: 68,
      targetValue: 100,
      unit: 'index',
      direction: 'higher_is_better',
      source: 'National Association of Realtors',
    },
    {
      id: 'bm-008',
      name: 'Education Performance Index',
      category: 'education',
      weight: 8,
      currentValue: 72,
      targetValue: 85,
      unit: 'index',
      direction: 'higher_is_better',
      source: 'Education Week',
    },
    {
      id: 'bm-009',
      name: 'State Debt Per Capita',
      category: 'fiscal',
      weight: 10,
      currentValue: 3890,
      targetValue: 2500,
      unit: 'USD',
      direction: 'lower_is_better',
      source: 'State Budget Office',
    },
  ],
};

export function getDataSourcesByCategory(category: string): DataSource[] {
  return dataSources.filter((ds) => ds.category === category);
}

export function getDataPointByMetric(metric: string): MaineDataPoint | undefined {
  return maineDataPoints.find((dp) => dp.metric === metric);
}

export function calculateBaselineProgress(): { overall: number; byCategory: Record<string, number> } {
  const metrics = growthMetricsBaseline.metrics;
  let totalWeightedProgress = 0;
  let totalWeight = 0;
  const categoryProgress: Record<string, { progress: number; weight: number }> = {};

  for (const metric of metrics) {
    let progress: number;
    if (metric.direction === 'higher_is_better') {
      progress = Math.min(100, (metric.currentValue / metric.targetValue) * 100);
    } else {
      progress = Math.min(100, (metric.targetValue / metric.currentValue) * 100);
    }

    totalWeightedProgress += progress * metric.weight;
    totalWeight += metric.weight;

    if (!categoryProgress[metric.category]) {
      categoryProgress[metric.category] = { progress: 0, weight: 0 };
    }
    categoryProgress[metric.category].progress += progress * metric.weight;
    categoryProgress[metric.category].weight += metric.weight;
  }

  const byCategory: Record<string, number> = {};
  for (const [category, data] of Object.entries(categoryProgress)) {
    byCategory[category] = data.weight > 0 ? data.progress / data.weight : 0;
  }

  return {
    overall: totalWeight > 0 ? totalWeightedProgress / totalWeight : 0,
    byCategory,
  };
}

export function getMaineVsNationalComparison(): Array<{ metric: string; maine: number; national: number; unit: string }> {
  return maineDataPoints
    .filter((dp) => dp.comparison?.nationalAverage !== undefined)
    .map((dp) => ({
      metric: dp.metric,
      maine: dp.value,
      national: dp.comparison!.nationalAverage!,
      unit: dp.unit,
    }));
}
