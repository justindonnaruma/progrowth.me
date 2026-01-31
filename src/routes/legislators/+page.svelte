<script lang="ts">
  import { Button, Card, Badge, Select, Label, Input } from 'flowbite-svelte';
  import { legislators, getAverageScoreByParty } from '$lib/data/legislators';
  import type { Legislator } from '$lib/types';

  let searchQuery = '';
  let partyFilter = 'all';
  let chamberFilter = 'all';
  let sortBy = 'score_desc';

  const partyAverages = getAverageScoreByParty();

  $: filteredLegislators = legislators
    .filter((leg) => {
      const matchesSearch = leg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        leg.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        leg.county.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesParty = partyFilter === 'all' || leg.party === partyFilter;
      const matchesChamber = chamberFilter === 'all' || leg.chamber === chamberFilter;
      return matchesSearch && matchesParty && matchesChamber;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'score_desc':
          return b.growthScore.overall - a.growthScore.overall;
        case 'score_asc':
          return a.growthScore.overall - b.growthScore.overall;
        case 'name_asc':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

  function getScoreColor(score: number): string {
    if (score >= 70) return 'bg-green-100 text-green-800';
    if (score >= 50) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  }

  function getPartyColor(party: string): string {
    switch (party) {
      case 'Democrat':
        return 'blue';
      case 'Republican':
        return 'red';
      case 'Independent':
        return 'purple';
      default:
        return 'dark';
    }
  }

  function getTrendIcon(trend: string): string {
    switch (trend) {
      case 'improving':
        return 'text-green-600';
      case 'declining':
        return 'text-red-600';
      default:
        return 'text-gray-400';
    }
  }
</script>

<svelte:head>
  <title>Legislators - Pro Growth Maine</title>
</svelte:head>

<!-- Header -->
<section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold">Legislator Scorecards</h1>
    <p class="mt-4 text-xl text-green-100 max-w-2xl">
      Track how Maine legislators vote on growth-oriented policies. Our scorecard
      measures performance across taxation, business climate, education, and more.
    </p>
  </div>
</section>

<!-- Party Averages -->
<section class="py-8 bg-gray-50 border-b">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-lg font-semibold text-gray-900 mb-4">Average Growth Scores by Party</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      {#each Object.entries(partyAverages) as [party, score]}
        <div class="bg-white rounded-lg p-4 shadow-sm border">
          <div class="flex items-center justify-between">
            <Badge color={getPartyColor(party)}>{party}</Badge>
            <span class="text-2xl font-bold text-gray-900">{score}</span>
          </div>
          <div class="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div
              class="h-2 rounded-full"
              class:bg-blue-600={party === 'Democrat'}
              class:bg-red-600={party === 'Republican'}
              class:bg-purple-600={party === 'Independent'}
              style="width: {score}%"
            ></div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Filters -->
<section class="py-6 bg-white border-b sticky top-16 z-40">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div>
        <Label class="mb-2">Search</Label>
        <Input
          placeholder="Name, district, or county..."
          bind:value={searchQuery}
        />
      </div>
      <div>
        <Label class="mb-2">Party</Label>
        <Select bind:value={partyFilter}>
          <option value="all">All Parties</option>
          <option value="Democrat">Democrat</option>
          <option value="Republican">Republican</option>
          <option value="Independent">Independent</option>
        </Select>
      </div>
      <div>
        <Label class="mb-2">Chamber</Label>
        <Select bind:value={chamberFilter}>
          <option value="all">All Chambers</option>
          <option value="Senate">Senate</option>
          <option value="House">House</option>
        </Select>
      </div>
      <div>
        <Label class="mb-2">Sort By</Label>
        <Select bind:value={sortBy}>
          <option value="score_desc">Highest Score First</option>
          <option value="score_asc">Lowest Score First</option>
          <option value="name_asc">Name (A-Z)</option>
          <option value="name_desc">Name (Z-A)</option>
        </Select>
      </div>
    </div>
  </div>
</section>

<!-- Legislators Grid -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <p class="text-sm text-gray-600 mb-6">
      Showing {filteredLegislators.length} of {legislators.length} legislators
    </p>

    {#if filteredLegislators.length > 0}
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each filteredLegislators as legislator}
          <Card class="h-full hover:shadow-lg transition-shadow">
            <div class="flex items-start justify-between mb-4">
              <Badge color={getPartyColor(legislator.party)}>{legislator.party}</Badge>
              <span class="text-sm text-gray-500">{legislator.chamber}</span>
            </div>

            <h3 class="text-lg font-semibold text-gray-900">{legislator.name}</h3>
            <p class="text-sm text-gray-600">{legislator.district}</p>
            <p class="text-sm text-gray-500">{legislator.county} County</p>

            <!-- Overall Score -->
            <div class="mt-4 p-4 bg-gray-50 rounded-lg">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-gray-700">Growth Score</span>
                <div class="flex items-center gap-2">
                  <span class={`text-2xl font-bold ${legislator.growthScore.overall >= 70 ? 'text-green-600' : legislator.growthScore.overall >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {legislator.growthScore.overall}
                  </span>
                  {#if legislator.growthScore.trend === 'improving'}
                    <svg class="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  {:else if legislator.growthScore.trend === 'declining'}
                    <svg class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  {:else}
                    <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14" />
                    </svg>
                  {/if}
                </div>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div
                  class="h-3 rounded-full transition-all"
                  class:bg-green-600={legislator.growthScore.overall >= 70}
                  class:bg-yellow-500={legislator.growthScore.overall >= 50 && legislator.growthScore.overall < 70}
                  class:bg-red-500={legislator.growthScore.overall < 50}
                  style="width: {legislator.growthScore.overall}%"
                ></div>
              </div>
            </div>

            <!-- Score Breakdown -->
            <div class="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div class="flex justify-between">
                <span class="text-gray-500">Tax Policy</span>
                <span class="font-medium">{legislator.growthScore.taxPolicy}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500">Business</span>
                <span class="font-medium">{legislator.growthScore.businessRegulation}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500">Education</span>
                <span class="font-medium">{legislator.growthScore.educationPolicy}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500">Housing</span>
                <span class="font-medium">{legislator.growthScore.housingPolicy}</span>
              </div>
            </div>

            <div class="mt-4 pt-4 border-t">
              <Button href="/legislators/{legislator.id}" color="light" class="w-full">
                View Full Profile
              </Button>
            </div>
          </Card>
        {/each}
      </div>
    {:else}
      <div class="text-center py-12 text-gray-500">
        No legislators match your filters.
      </div>
    {/if}
  </div>
</section>

<!-- Methodology -->
<section class="py-12 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 text-center mb-8">How We Score Legislators</h2>
    <div class="grid md:grid-cols-3 gap-8">
      <Card>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Voting Record</h3>
        <p class="text-gray-600 text-sm">
          We analyze votes on key legislation related to taxes, business regulation,
          education, and fiscal policy.
        </p>
      </Card>
      <Card>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Policy Positions</h3>
        <p class="text-gray-600 text-sm">
          Public statements and sponsored legislation are evaluated against our
          growth-oriented baseline metrics.
        </p>
      </Card>
      <Card>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Economic Impact</h3>
        <p class="text-gray-600 text-sm">
          We assess the projected economic impact of supported policies on Maine
          residents and businesses.
        </p>
      </Card>
    </div>
  </div>
</section>