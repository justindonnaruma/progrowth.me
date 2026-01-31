<script lang="ts">
  import { Button, Card } from 'flowbite-svelte';
  import { getActivePolls } from '$lib/data/polls';
  import { getTopPerformers, getAverageScoreByParty } from '$lib/data/legislators';
  import { maineDataPoints, calculateBaselineProgress } from '$lib/data/maine-data';
  import { getHighImpactPolicies } from '$lib/data/policies';

  const activePolls = getActivePolls();
  const topLegislators = getTopPerformers(3);
  const partyAverages = getAverageScoreByParty();
  const baselineProgress = calculateBaselineProgress();
  const keyMetrics = maineDataPoints.slice(0, 6);
  const topPolicies = getHighImpactPolicies(40).slice(0, 3);
</script>

<!-- Hero Section -->
<section class="bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white">
  <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <div class="text-center">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Building a Prosperous
        <span class="text-green-300">Maine</span>
      </h1>
      <p class="mt-6 text-xl text-green-100 max-w-3xl mx-auto">
        Advocating for the social and economic well-being of Maine's residents
        through data-driven policy analysis, citizen engagement, and legislative accountability.
      </p>
      <div class="mt-10 flex flex-col sm:flex-row justify-center gap-4">
        <Button href="/polls" size="xl" class="bg-white text-green-800 hover:bg-green-50">
          Take a Survey
        </Button>
        <Button href="/legislators" size="xl" color="light" outline class="border-white text-white hover:bg-white/10">
          View Legislator Scores
        </Button>
      </div>
    </div>
  </div>
</section>

<!-- Key Statistics -->
<section class="py-16 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-900">Maine by the Numbers</h2>
      <p class="mt-2 text-gray-600">Key metrics driving our policy recommendations</p>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {#each keyMetrics as metric}
        <Card class="text-center p-4">
          <p class="text-2xl font-bold text-green-700">
            {typeof metric.value === 'number' && metric.value > 1000
              ? metric.value.toLocaleString()
              : metric.value}{metric.unit === '%' ? '%' : ''}
          </p>
          <p class="text-sm text-gray-600 mt-1">{metric.metric}</p>
          {#if metric.comparison?.nationalAverage}
            <p class="text-xs text-gray-400 mt-1">
              National: {metric.comparison.nationalAverage}{metric.unit === '%' ? '%' : ''}
            </p>
          {/if}
        </Card>
      {/each}
    </div>
  </div>
</section>

<!-- Growth Progress -->
<section class="py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Growth Metrics Baseline</h2>
        <p class="mt-4 text-gray-600">
          We track Maine's progress against key growth-oriented metrics. Our baseline
          framework measures performance across taxation, business climate, education,
          housing, and fiscal responsibility.
        </p>
        <div class="mt-8">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Overall Progress</span>
            <span class="text-sm font-bold text-green-700">{Math.round(baselineProgress.overall)}%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-4">
            <div
              class="bg-green-600 h-4 rounded-full transition-all duration-500"
              style="width: {baselineProgress.overall}%"
            ></div>
          </div>
        </div>
        <div class="mt-6 space-y-3">
          {#each Object.entries(baselineProgress.byCategory).slice(0, 4) as [category, progress]}
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-600 capitalize">{category.replace('_', ' ')}</span>
                <span class="text-xs font-medium text-gray-700">{Math.round(progress)}%</span>
              </div>
              <div class="w-full bg-gray-100 rounded-full h-2">
                <div
                  class="bg-green-500 h-2 rounded-full"
                  style="width: {progress}%"
                ></div>
              </div>
            </div>
          {/each}
        </div>
        <Button href="/analysis" class="mt-8" color="green">
          View Full Analysis
        </Button>
      </div>
      <div class="bg-green-50 rounded-2xl p-8">
        <h3 class="text-xl font-bold text-gray-900 mb-6">Party Growth Scores</h3>
        <div class="space-y-6">
          {#each Object.entries(partyAverages) as [party, score]}
            <div class="flex items-center">
              <div class="w-24 text-sm font-medium text-gray-700">{party}</div>
              <div class="flex-1 mx-4">
                <div class="w-full bg-gray-200 rounded-full h-6">
                  <div
                    class="h-6 rounded-full flex items-center justify-end pr-2 text-xs font-bold text-white"
                    class:bg-blue-600={party === 'Democrat'}
                    class:bg-red-600={party === 'Republican'}
                    class:bg-purple-600={party === 'Independent'}
                    style="width: {score}%"
                  >
                    {score}
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Active Polls -->
<section class="py-16 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Your Voice Matters</h2>
        <p class="mt-2 text-gray-600">Participate in our active surveys</p>
      </div>
      <Button href="/polls" color="light">View All Polls</Button>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each activePolls as poll}
        <Card class="h-full">
          <div class="flex items-start justify-between">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
              {poll.category}
            </span>
            <span class="text-sm text-gray-500">{poll.totalResponses.toLocaleString()} responses</span>
          </div>
          <h3 class="mt-4 text-lg font-semibold text-gray-900">{poll.title}</h3>
          <p class="mt-2 text-sm text-gray-600 line-clamp-2">{poll.description}</p>
          <div class="mt-4 pt-4 border-t border-gray-100">
            <Button href="/polls/{poll.id}" size="sm" color="green" class="w-full">
              Take Survey
            </Button>
          </div>
        </Card>
      {/each}
    </div>
  </div>
</section>

<!-- Top Legislators -->
<section class="py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Top Pro-Growth Legislators</h2>
        <p class="mt-2 text-gray-600">Based on our growth-oriented metrics baseline</p>
      </div>
      <Button href="/legislators" color="light">View All Legislators</Button>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      {#each topLegislators as legislator}
        <Card class="h-full">
          <div class="flex items-start justify-between">
            <span
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
              class:bg-blue-100={legislator.party === 'Democrat'}
              class:text-blue-800={legislator.party === 'Democrat'}
              class:bg-red-100={legislator.party === 'Republican'}
              class:text-red-800={legislator.party === 'Republican'}
            >
              {legislator.party}
            </span>
            <span class="text-sm text-gray-500">{legislator.chamber}</span>
          </div>
          <h3 class="mt-4 text-lg font-semibold text-gray-900">{legislator.name}</h3>
          <p class="text-sm text-gray-600">{legislator.district} - {legislator.county}</p>
          <div class="mt-4">
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">Growth Score</span>
              <span class="text-lg font-bold text-green-700">{legislator.growthScore.overall}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div
                class="bg-green-600 h-2 rounded-full"
                style="width: {legislator.growthScore.overall}%"
              ></div>
            </div>
          </div>
          <div class="mt-4 pt-4 border-t border-gray-100">
            <Button href="/legislators/{legislator.id}" size="sm" color="light" class="w-full">
              View Profile
            </Button>
          </div>
        </Card>
      {/each}
    </div>
  </div>
</section>

<!-- Policy Recommendations -->
<section class="py-16 bg-green-800 text-white">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold">Policy Recommendations</h2>
      <p class="mt-2 text-green-200">Data-driven solutions for Maine's future</p>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      {#each topPolicies as policy}
        <div class="bg-white/10 backdrop-blur rounded-xl p-6">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-200 text-green-900 capitalize">
            {policy.category.replace('_', ' ')}
          </span>
          <h3 class="mt-4 text-lg font-semibold">{policy.title}</h3>
          <p class="mt-2 text-sm text-green-100 line-clamp-3">{policy.summary}</p>
          <div class="mt-4 flex items-center justify-between text-sm">
            <span class="text-green-200">Impact Score</span>
            <span class="font-bold text-green-300">+{policy.impact.economicImpact}</span>
          </div>
        </div>
      {/each}
    </div>
    <div class="text-center mt-10">
      <Button href="/policy" size="lg" class="bg-white text-green-800 hover:bg-green-50">
        View All Recommendations
      </Button>
    </div>
  </div>
</section>

<!-- Call to Action -->
<section class="py-20">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-3xl font-bold text-gray-900">Join the Movement</h2>
    <p class="mt-4 text-lg text-gray-600">
      Help us build a more prosperous Maine. Your voice matters in shaping
      policies that support small businesses, improve education, and create
      economic opportunities for all Mainers.
    </p>
    <div class="mt-8 flex flex-col sm:flex-row justify-center gap-4">
      <Button href="/polls" size="lg" color="green">
        Take a Survey
      </Button>
      <Button href="/about" size="lg" color="light">
        Learn More About Us
      </Button>
    </div>
  </div>
</section>
