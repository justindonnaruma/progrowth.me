<script lang="ts">
  import { page } from '$app/stores';
  import { Button, Card, Badge, Tabs, TabItem } from 'flowbite-svelte';
  import { getLegislatorById } from '$lib/data/legislators';

  const legislatorId = $page.params.id;
  const legislator = getLegislatorById(legislatorId);

  function getPartyColor(party: string): string {
    switch (party) {
      case 'Democrat': return 'blue';
      case 'Republican': return 'red';
      case 'Independent': return 'purple';
      default: return 'dark';
    }
  }

  function getScoreColor(score: number): string {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  }

  function getScoreBgColor(score: number): string {
    if (score >= 70) return 'bg-green-600';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  }
</script>

<svelte:head>
  <title>{legislator?.name || 'Legislator'} - Pro Growth Maine</title>
</svelte:head>

{#if legislator}
  <!-- Header -->
  <section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-2 mb-4">
        <a href="/legislators" class="text-green-200 hover:text-white">Legislators</a>
        <span class="text-green-400">/</span>
        <span class="text-green-100">{legislator.name}</span>
      </div>

      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div class="flex items-center gap-3 mb-2">
            <h1 class="text-3xl font-bold">{legislator.name}</h1>
            <Badge color={getPartyColor(legislator.party)} class="text-sm">
              {legislator.party}
            </Badge>
          </div>
          <p class="text-green-100">
            {legislator.chamber} - {legislator.district}
          </p>
          <p class="text-green-200 text-sm">
            {legislator.county} County
          </p>
        </div>

        <div class="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
          <p class="text-sm text-green-200 mb-1">Growth Score</p>
          <p class="text-5xl font-bold">{legislator.growthScore.overall}</p>
          <div class="mt-2 flex items-center justify-center gap-1 text-sm">
            {#if legislator.growthScore.trend === 'improving'}
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              <span class="text-green-300">Improving</span>
            {:else if legislator.growthScore.trend === 'declining'}
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span class="text-red-300">Declining</span>
            {:else}
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14" />
              </svg>
              <span class="text-green-200">Stable</span>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Content -->
  <section class="py-12">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Score Breakdown -->
          <Card>
            <h2 class="text-xl font-bold text-gray-900 mb-6">Score Breakdown</h2>
            <div class="space-y-4">
              {#each [
                { label: 'Tax Policy', score: legislator.growthScore.taxPolicy },
                { label: 'Business Regulation', score: legislator.growthScore.businessRegulation },
                { label: 'Education Policy', score: legislator.growthScore.educationPolicy },
                { label: 'Housing Policy', score: legislator.growthScore.housingPolicy },
                { label: 'Fiscal Responsibility', score: legislator.growthScore.fiscalResponsibility },
              ] as metric}
                <div>
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-sm font-medium text-gray-700">{metric.label}</span>
                    <span class={`text-lg font-bold ${getScoreColor(metric.score)}`}>{metric.score}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3">
                    <div
                      class={`h-3 rounded-full ${getScoreBgColor(metric.score)}`}
                      style="width: {metric.score}%"
                    ></div>
                  </div>
                </div>
              {/each}
            </div>
          </Card>

          <!-- Voting Record -->
          <Card>
            <h2 class="text-xl font-bold text-gray-900 mb-6">Voting Record Summary</h2>
            <div class="grid grid-cols-3 gap-4 text-center mb-6">
              <div class="p-4 bg-green-50 rounded-lg">
                <p class="text-2xl font-bold text-green-600">{legislator.votingRecord.proGrowthVotes}</p>
                <p class="text-sm text-gray-600">Pro-Growth Votes</p>
              </div>
              <div class="p-4 bg-red-50 rounded-lg">
                <p class="text-2xl font-bold text-red-600">{legislator.votingRecord.antiGrowthVotes}</p>
                <p class="text-sm text-gray-600">Anti-Growth Votes</p>
              </div>
              <div class="p-4 bg-gray-50 rounded-lg">
                <p class="text-2xl font-bold text-gray-600">{legislator.votingRecord.abstentions}</p>
                <p class="text-sm text-gray-600">Abstentions</p>
              </div>
            </div>

            <h3 class="font-semibold text-gray-900 mb-4">Key Votes</h3>
            <div class="space-y-4">
              {#each legislator.votingRecord.keyVotes as vote}
                <div class="flex items-start justify-between p-4 border rounded-lg">
                  <div>
                    <p class="font-medium text-gray-900">{vote.billTitle}</p>
                    <p class="text-sm text-gray-500">{vote.billId} - {new Date(vote.date).toLocaleDateString()}</p>
                    <Badge color={vote.isProGrowth ? 'green' : 'red'} class="mt-2">
                      {vote.isProGrowth ? 'Pro-Growth' : 'Anti-Growth'}
                    </Badge>
                  </div>
                  <Badge
                    color={vote.vote === 'yes' ? 'green' : vote.vote === 'no' ? 'red' : 'dark'}
                    class="uppercase"
                  >
                    {vote.vote}
                  </Badge>
                </div>
              {/each}
            </div>
          </Card>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Info Card -->
          <Card>
            <h3 class="font-semibold text-gray-900 mb-4">Details</h3>
            <dl class="space-y-3 text-sm">
              <div class="flex justify-between">
                <dt class="text-gray-500">Chamber</dt>
                <dd class="font-medium text-gray-900">{legislator.chamber}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-gray-500">District</dt>
                <dd class="font-medium text-gray-900">{legislator.district}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-gray-500">County</dt>
                <dd class="font-medium text-gray-900">{legislator.county}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-gray-500">Term Start</dt>
                <dd class="font-medium text-gray-900">{new Date(legislator.termStart).toLocaleDateString()}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-gray-500">Term End</dt>
                <dd class="font-medium text-gray-900">{new Date(legislator.termEnd).toLocaleDateString()}</dd>
              </div>
            </dl>
          </Card>

          <!-- Committees -->
          <Card>
            <h3 class="font-semibold text-gray-900 mb-4">Committees</h3>
            <ul class="space-y-2">
              {#each legislator.committees as committee}
                <li class="text-sm text-gray-700 flex items-start gap-2">
                  <svg class="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4" />
                  </svg>
                  {committee}
                </li>
              {/each}
            </ul>
          </Card>

          <!-- Actions -->
          <Card class="bg-green-50 border-green-200">
            <h3 class="font-semibold text-gray-900 mb-4">Take Action</h3>
            <div class="space-y-3">
              {#if legislator.contactEmail}
                <Button href="mailto:{legislator.contactEmail}" color="green" class="w-full">
                  Contact Legislator
                </Button>
              {/if}
              <Button href="/legislators" color="light" class="w-full">
                Compare Legislators
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </section>
{:else}
  <section class="py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900">Legislator Not Found</h1>
      <p class="mt-4 text-gray-600">The legislator you're looking for doesn't exist.</p>
      <Button href="/legislators" color="green" class="mt-8">View All Legislators</Button>
    </div>
  </section>
{/if}