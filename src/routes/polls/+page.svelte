<script lang="ts">
  import { Button, Card, Badge, Tabs, TabItem } from 'flowbite-svelte';
  import { polls, getActivePolls, getClosedPolls, getPollResults } from '$lib/data/polls';

  const activePolls = getActivePolls();
  const closedPolls = getClosedPolls();

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      taxation: 'bg-yellow-100 text-yellow-800',
      education: 'bg-blue-100 text-blue-800',
      healthcare: 'bg-red-100 text-red-800',
      housing: 'bg-purple-100 text-purple-800',
      business: 'bg-green-100 text-green-800',
      environment: 'bg-teal-100 text-teal-800',
      infrastructure: 'bg-orange-100 text-orange-800',
      general: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.general;
  }
</script>

<svelte:head>
  <title>Polls & Surveys - Pro Growth Maine</title>
</svelte:head>

<!-- Header -->
<section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold">Polls & Surveys</h1>
    <p class="mt-4 text-xl text-green-100 max-w-2xl">
      Your voice shapes Maine's future. Participate in our surveys to help inform
      data-driven policy recommendations.
    </p>
  </div>
</section>

<!-- Polls Listing -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <Tabs style="underline" class="mb-8">
      <TabItem open title="Active Surveys ({activePolls.length})">
        {#if activePolls.length > 0}
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {#each activePolls as poll}
              <Card class="h-full">
                <div class="flex items-start justify-between mb-4">
                  <span class={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(poll.category)}`}>
                    {poll.category}
                  </span>
                  <Badge color="green">Active</Badge>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">{poll.title}</h3>
                <p class="mt-2 text-sm text-gray-600">{poll.description}</p>
                <div class="mt-4 space-y-2 text-sm text-gray-500">
                  <div class="flex justify-between">
                    <span>Responses:</span>
                    <span class="font-medium">{poll.totalResponses.toLocaleString()}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Questions:</span>
                    <span class="font-medium">{poll.questions.length}</span>
                  </div>
                  {#if poll.closesAt}
                    <div class="flex justify-between">
                      <span>Closes:</span>
                      <span class="font-medium">{new Date(poll.closesAt).toLocaleDateString()}</span>
                    </div>
                  {/if}
                </div>
                <div class="mt-6 pt-4 border-t border-gray-100 flex gap-2">
                  <Button href="/polls/{poll.id}" color="green" class="flex-1">
                    Take Survey
                  </Button>
                  <Button href="/polls/{poll.id}/results" color="light" class="flex-1">
                    View Results
                  </Button>
                </div>
              </Card>
            {/each}
          </div>
        {:else}
          <div class="text-center py-12 text-gray-500">
            No active surveys at this time. Check back soon!
          </div>
        {/if}
      </TabItem>

      <TabItem title="Closed Surveys ({closedPolls.length})">
        {#if closedPolls.length > 0}
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {#each closedPolls as poll}
              <Card class="h-full">
                <div class="flex items-start justify-between mb-4">
                  <span class={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(poll.category)}`}>
                    {poll.category}
                  </span>
                  <Badge color="dark">Closed</Badge>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">{poll.title}</h3>
                <p class="mt-2 text-sm text-gray-600">{poll.description}</p>
                <div class="mt-4 space-y-2 text-sm text-gray-500">
                  <div class="flex justify-between">
                    <span>Total Responses:</span>
                    <span class="font-medium">{poll.totalResponses.toLocaleString()}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Closed:</span>
                    <span class="font-medium">{new Date(poll.closesAt || '').toLocaleDateString()}</span>
                  </div>
                </div>
                <div class="mt-6 pt-4 border-t border-gray-100">
                  <Button href="/polls/{poll.id}/results" color="light" class="w-full">
                    View Results
                  </Button>
                </div>
              </Card>
            {/each}
          </div>
        {:else}
          <div class="text-center py-12 text-gray-500">
            No closed surveys yet.
          </div>
        {/if}
      </TabItem>
    </Tabs>
  </div>
</section>

<!-- Why Participate -->
<section class="py-12 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 text-center mb-8">Why Your Input Matters</h2>
    <div class="grid md:grid-cols-3 gap-8">
      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 class="mt-4 text-lg font-semibold text-gray-900">Data-Driven Policy</h3>
        <p class="mt-2 text-gray-600">Your responses directly inform our policy recommendations and advocacy efforts.</p>
      </div>
      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 class="mt-4 text-lg font-semibold text-gray-900">Community Voice</h3>
        <p class="mt-2 text-gray-600">Join thousands of Mainers in shaping the conversation about our state's future.</p>
      </div>
      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h3 class="mt-4 text-lg font-semibold text-gray-900">Anonymous & Secure</h3>
        <p class="mt-2 text-gray-600">Your responses are anonymous and your data is protected.</p>
      </div>
    </div>
  </div>
</section>