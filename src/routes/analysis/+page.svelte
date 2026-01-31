<script lang="ts">
  import { Button, Card, Badge, Tabs, TabItem } from 'flowbite-svelte';
  import { polls, pollResults } from '$lib/data/polls';
  import { legislators, getAverageScoreByParty, getTopPerformers, getBottomPerformers } from '$lib/data/legislators';
  import { maineDataPoints, calculateBaselineProgress } from '$lib/data/maine-data';
  import { policyRecommendations, getHighImpactPolicies } from '$lib/data/policies';

  const partyAverages = getAverageScoreByParty();
  const baselineProgress = calculateBaselineProgress();
  const topLegislators = getTopPerformers(5);
  const bottomLegislators = getBottomPerformers(5);
  const highImpactPolicies = getHighImpactPolicies(40);

  // Calculate poll insights
  const taxPollResults = pollResults['poll-001'];
  const totalTaxResponses = taxPollResults ? Object.values(taxPollResults.q1).reduce((a, b) => a + b, 0) : 0;
  const highTaxBurden = taxPollResults ? (taxPollResults.q1['4 - High'] + taxPollResults.q1['5 - Very High']) / totalTaxResponses * 100 : 0;

  // Policy status counts
  const proposedCount = policyRecommendations.filter(p => p.status === 'proposed').length;
  const inProgressCount = policyRecommendations.filter(p => p.status === 'in_progress').length;
  const enactedCount = policyRecommendations.filter(p => p.status === 'enacted').length;
  const totalPolicies = policyRecommendations.length;
</script>

<svelte:head>
  <title>Analysis - Pro Growth Maine</title>
</svelte:head>

<!-- Header -->
<section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold">Data Analysis Dashboard</h1>
    <p class="mt-4 text-xl text-green-100 max-w-2xl">
      Comprehensive analysis of polling data, legislator performance, and Maine economic metrics
      to inform growth-oriented policy decisions.
    </p>
  </div>
</section>

<!-- Summary Cards -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <Card class="text-center bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <p class="text-sm text-gray-600">Growth Baseline Progress</p>
        <p class="text-4xl font-bold text-green-700 mt-2">{Math.round(baselineProgress.overall)}%</p>
        <p class="text-xs text-gray-500 mt-1">toward target metrics</p>
      </Card>
      <Card class="text-center bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <p class="text-sm text-gray-600">Survey Responses</p>
        <p class="text-4xl font-bold text-blue-700 mt-2">{polls.reduce((sum, p) => sum + p.totalResponses, 0).toLocaleString()}</p>
        <p class="text-xs text-gray-500 mt-1">across all polls</p>
      </Card>
      <Card class="text-center bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
        <p class="text-sm text-gray-600">Legislators Tracked</p>
        <p class="text-4xl font-bold text-purple-700 mt-2">{legislators.length}</p>
        <p class="text-xs text-gray-500 mt-1">with growth scores</p>
      </Card>
      <Card class="text-center bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
        <p class="text-sm text-gray-600">Policy Recommendations</p>
        <p class="text-4xl font-bold text-orange-700 mt-2">{policyRecommendations.length}</p>
        <p class="text-xs text-gray-500 mt-1">data-driven proposals</p>
      </Card>
    </div>
  </div>
</section>

<!-- Analysis Tabs -->
<section class="py-8">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <Tabs style="underline">
      <!-- Poll Analysis Tab -->
      <TabItem open title="Poll Insights">
        <div class="mt-6 grid lg:grid-cols-2 gap-8">
          <Card>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Tax Burden Perception</h3>
            <div class="space-y-4">
              <div class="p-4 bg-red-50 rounded-lg">
                <p class="text-3xl font-bold text-red-700">{Math.round(highTaxBurden)}%</p>
                <p class="text-sm text-gray-600">of respondents rate their tax burden as "High" or "Very High"</p>
              </div>
              {#if taxPollResults}
                <h4 class="font-medium text-gray-700 mt-4">Preferred Tax Reform</h4>
                {#each Object.entries(taxPollResults.q2).sort((a, b) => b[1] - a[1]).slice(0, 3) as [option, count]}
                  {@const total = Object.values(taxPollResults.q2).reduce((a, b) => a + b, 0)}
                  {@const percentage = Math.round((count / total) * 100)}
                  <div class="flex items-center gap-2">
                    <div class="flex-1 bg-gray-100 rounded-full h-3">
                      <div class="bg-green-600 h-3 rounded-full" style="width: {percentage}%"></div>
                    </div>
                    <span class="text-sm font-medium w-12 text-right">{percentage}%</span>
                    <span class="text-sm text-gray-600 w-48">{option}</span>
                  </div>
                {/each}
              {/if}
            </div>
          </Card>

          <Card>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Key Poll Findings</h3>
            <div class="space-y-4">
              <div class="p-4 border-l-4 border-green-600 bg-green-50">
                <p class="font-medium text-gray-900">Tax System Fairness</p>
                <p class="text-sm text-gray-600">71% of Mainers believe the tax system is NOT fair to low-income residents</p>
              </div>
              <div class="p-4 border-l-4 border-blue-600 bg-blue-50">
                <p class="font-medium text-gray-900">Business Climate</p>
                <p class="text-sm text-gray-600">Finding qualified workers is the #1 challenge for Maine businesses</p>
              </div>
              <div class="p-4 border-l-4 border-purple-600 bg-purple-50">
                <p class="font-medium text-gray-900">School Choice</p>
                <p class="text-sm text-gray-600">60% of respondents support or strongly support expanding school choice</p>
              </div>
              <div class="p-4 border-l-4 border-orange-600 bg-orange-50">
                <p class="font-medium text-gray-900">Housing Crisis</p>
                <p class="text-sm text-gray-600">61% of Mainers spend more than 30% of income on housing</p>
              </div>
            </div>
          </Card>
        </div>
      </TabItem>

      <!-- Legislator Analysis Tab -->
      <TabItem title="Legislator Analysis">
        <div class="mt-6 grid lg:grid-cols-2 gap-8">
          <Card>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Party Performance Comparison</h3>
            <div class="space-y-6">
              {#each Object.entries(partyAverages).sort((a, b) => b[1] - a[1]) as [party, score]}
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <Badge color={party === 'Republican' ? 'red' : party === 'Democrat' ? 'blue' : 'purple'}>
                      {party}
                    </Badge>
                    <span class="text-2xl font-bold" class:text-green-600={score >= 70} class:text-yellow-600={score >= 50 && score < 70} class:text-red-600={score < 50}>
                      {score}
                    </span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-4">
                    <div
                      class="h-4 rounded-full"
                      class:bg-green-600={score >= 70}
                      class:bg-yellow-500={score >= 50 && score < 70}
                      class:bg-red-500={score < 50}
                      style="width: {score}%"
                    ></div>
                  </div>
                </div>
              {/each}
            </div>
          </Card>

          <div class="space-y-6">
            <Card>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
              <div class="space-y-3">
                {#each topLegislators as leg, index}
                  <div class="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <div class="flex items-center gap-3">
                      <span class="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <p class="font-medium text-gray-900">{leg.name}</p>
                        <p class="text-xs text-gray-500">{leg.party} - {leg.chamber}</p>
                      </div>
                    </div>
                    <span class="text-lg font-bold text-green-600">{leg.growthScore.overall}</span>
                  </div>
                {/each}
              </div>
            </Card>

            <Card>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Needs Improvement</h3>
              <div class="space-y-3">
                {#each bottomLegislators as leg, index}
                  <div class="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <div class="flex items-center gap-3">
                      <span class="w-6 h-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-sm font-bold">
                        {legislators.length - index}
                      </span>
                      <div>
                        <p class="font-medium text-gray-900">{leg.name}</p>
                        <p class="text-xs text-gray-500">{leg.party} - {leg.chamber}</p>
                      </div>
                    </div>
                    <span class="text-lg font-bold text-red-600">{leg.growthScore.overall}</span>
                  </div>
                {/each}
              </div>
            </Card>
          </div>
        </div>
      </TabItem>

      <!-- Economic Analysis Tab -->
      <TabItem title="Economic Indicators">
        <div class="mt-6 grid lg:grid-cols-3 gap-6">
          {#each maineDataPoints.filter(dp => dp.comparison?.nationalAverage) as dataPoint}
            {@const diff = dataPoint.value - (dataPoint.comparison?.nationalAverage || 0)}
            {@const isPositive = dataPoint.metric.includes('Tax') || dataPoint.metric.includes('Age') ? diff < 0 : diff > 0}
            <Card>
              <div class="flex items-start justify-between mb-2">
                <h4 class="font-medium text-gray-900">{dataPoint.metric}</h4>
                <Badge color={isPositive ? 'green' : 'red'}>
                  {isPositive ? 'Better' : 'Behind'}
                </Badge>
              </div>
              <div class="grid grid-cols-2 gap-4 mt-4">
                <div class="text-center p-3 bg-green-50 rounded">
                  <p class="text-xs text-gray-500">Maine</p>
                  <p class="text-xl font-bold text-green-700">
                    {dataPoint.value}{dataPoint.unit === '%' ? '%' : ''}
                  </p>
                </div>
                <div class="text-center p-3 bg-gray-50 rounded">
                  <p class="text-xs text-gray-500">National</p>
                  <p class="text-xl font-bold text-gray-700">
                    {dataPoint.comparison?.nationalAverage}{dataPoint.unit === '%' ? '%' : ''}
                  </p>
                </div>
              </div>
              <p class="text-xs text-gray-500 mt-3">Source: {dataPoint.source}</p>
            </Card>
          {/each}
        </div>
      </TabItem>

      <!-- Policy Impact Tab -->
      <TabItem title="Policy Impact">
        <div class="mt-6">
          <div class="grid lg:grid-cols-2 gap-8">
            <Card>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">High-Impact Policy Recommendations</h3>
              <div class="space-y-4">
                {#each highImpactPolicies.slice(0, 5) as policy}
                  <div class="p-4 border rounded-lg hover:bg-gray-50">
                    <div class="flex items-start justify-between">
                      <div>
                        <h4 class="font-medium text-gray-900">{policy.title}</h4>
                        <Badge color="dark" class="mt-1 capitalize">{policy.category.replace('_', ' ')}</Badge>
                      </div>
                      <div class="text-right">
                        <p class="text-2xl font-bold text-green-600">+{policy.impact.economicImpact}</p>
                        <p class="text-xs text-gray-500">impact score</p>
                      </div>
                    </div>
                    <p class="text-sm text-gray-600 mt-2 line-clamp-2">{policy.summary}</p>
                  </div>
                {/each}
              </div>
            </Card>

            <Card>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Policy Status Distribution</h3>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between mb-1">
                    <span class="text-sm text-gray-600">Proposed</span>
                    <span class="text-sm font-medium">{proposedCount} ({Math.round(proposedCount/totalPolicies*100)}%)</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-yellow-500 h-3 rounded-full" style="width: {proposedCount/totalPolicies*100}%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between mb-1">
                    <span class="text-sm text-gray-600">In Progress</span>
                    <span class="text-sm font-medium">{inProgressCount} ({Math.round(inProgressCount/totalPolicies*100)}%)</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-blue-500 h-3 rounded-full" style="width: {inProgressCount/totalPolicies*100}%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between mb-1">
                    <span class="text-sm text-gray-600">Enacted</span>
                    <span class="text-sm font-medium">{enactedCount} ({Math.round(enactedCount/totalPolicies*100)}%)</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-green-500 h-3 rounded-full" style="width: {enactedCount/totalPolicies*100}%"></div>
                  </div>
                </div>
              </div>

              <div class="mt-8">
                <h4 class="font-medium text-gray-900 mb-3">Budget Impact Summary</h4>
                <div class="grid grid-cols-2 gap-4">
                  <div class="p-3 bg-red-50 rounded text-center">
                    <p class="text-sm text-gray-600">Cost</p>
                    <p class="text-xl font-bold text-red-700">
                      ${Math.abs(policyRecommendations.reduce((sum, p) => sum + (p.impact.budgetImpact < 0 ? p.impact.budgetImpact : 0), 0))}M
                    </p>
                  </div>
                  <div class="p-3 bg-green-50 rounded text-center">
                    <p class="text-sm text-gray-600">Savings</p>
                    <p class="text-xl font-bold text-green-700">
                      ${policyRecommendations.reduce((sum, p) => sum + (p.impact.budgetImpact > 0 ? p.impact.budgetImpact : 0), 0)}M
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </TabItem>
    </Tabs>
  </div>
</section>

<!-- CTA -->
<section class="py-12 bg-green-800 text-white">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-2xl font-bold">Want to dive deeper?</h2>
    <p class="mt-2 text-green-100">Explore our detailed data explorer or participate in our surveys.</p>
    <div class="mt-6 flex flex-col sm:flex-row justify-center gap-4">
      <Button href="/data-explorer" size="lg" class="bg-white text-green-800 hover:bg-green-50">
        Explore Data
      </Button>
      <Button href="/polls" size="lg" color="light" outline class="border-white text-white hover:bg-white/10">
        Take a Survey
      </Button>
    </div>
  </div>
</section>