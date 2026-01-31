<script lang="ts">
  import { page } from '$app/stores';
  import { Button, Card } from 'flowbite-svelte';
  import { getPollById, getPollResults } from '$lib/data/polls';

  const pollId = $page.params.id;
  const poll = getPollById(pollId);
  const results = getPollResults(pollId);

  function getPercentage(count: number, total: number): number {
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }

  function getTotalForQuestion(questionResults: Record<string, number>): number {
    return Object.values(questionResults).reduce((a, b) => a + b, 0);
  }

  function getBarColor(index: number): string {
    const colors = ['bg-green-600', 'bg-blue-600', 'bg-yellow-500', 'bg-purple-600', 'bg-red-500', 'bg-teal-500'];
    return colors[index % colors.length];
  }
</script>

<svelte:head>
  <title>Results: {poll?.title || 'Survey'} - Pro Growth Maine</title>
</svelte:head>

{#if poll && results}
  <!-- Header -->
  <section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-2 mb-4">
        <a href="/polls" class="text-green-200 hover:text-white">Polls</a>
        <span class="text-green-400">/</span>
        <a href="/polls/{pollId}" class="text-green-200 hover:text-white">{poll.title}</a>
        <span class="text-green-400">/</span>
        <span class="text-green-100">Results</span>
      </div>
      <h1 class="text-3xl font-bold">Survey Results</h1>
      <p class="mt-2 text-green-100">{poll.title}</p>
      <div class="mt-4 flex items-center gap-4 text-sm">
        <span class="bg-green-600 px-3 py-1 rounded-full">
          {poll.totalResponses.toLocaleString()} total responses
        </span>
        <span class="capitalize">{poll.status}</span>
      </div>
    </div>
  </section>

  <!-- Results -->
  <section class="py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="space-y-8">
        {#each poll.questions as question, qIndex}
          {#if results[question.id]}
            <Card>
              <div class="flex items-start gap-4 mb-6">
                <span class="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold">
                  {qIndex + 1}
                </span>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">{question.text}</h3>
                  <p class="text-sm text-gray-500 mt-1">
                    {getTotalForQuestion(results[question.id]).toLocaleString()} responses
                  </p>
                </div>
              </div>

              <div class="space-y-4">
                {#each Object.entries(results[question.id]).sort((a, b) => b[1] - a[1]) as [option, count], index}
                  {@const total = getTotalForQuestion(results[question.id])}
                  {@const percentage = getPercentage(count, total)}
                  <div>
                    <div class="flex justify-between items-center mb-1">
                      <span class="text-sm text-gray-700">{option}</span>
                      <span class="text-sm font-medium text-gray-900">{percentage}% ({count.toLocaleString()})</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-4">
                      <div
                        class="{getBarColor(index)} h-4 rounded-full transition-all duration-500"
                        style="width: {percentage}%"
                      ></div>
                    </div>
                  </div>
                {/each}
              </div>
            </Card>
          {/if}
        {/each}
      </div>

      <!-- Key Insights -->
      <Card class="mt-8 bg-green-50 border-green-200">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
        <ul class="space-y-2 text-gray-700">
          <li class="flex items-start gap-2">
            <svg class="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>This data informs Pro Growth Maine's policy recommendations.</span>
          </li>
          <li class="flex items-start gap-2">
            <svg class="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Results are shared with legislators and stakeholders.</span>
          </li>
          <li class="flex items-start gap-2">
            <svg class="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Your voice helps shape a more prosperous Maine.</span>
          </li>
        </ul>
      </Card>

      <div class="mt-8 flex justify-between">
        <Button href="/polls" color="light">Back to Polls</Button>
        <Button href="/analysis" color="green">View Full Analysis</Button>
      </div>
    </div>
  </section>
{:else}
  <section class="py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900">Results Not Found</h1>
      <p class="mt-4 text-gray-600">The survey results you're looking for don't exist.</p>
      <Button href="/polls" color="green" class="mt-8">View All Polls</Button>
    </div>
  </section>
{/if}