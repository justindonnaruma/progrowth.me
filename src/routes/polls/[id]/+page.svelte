<script lang="ts">
  import { page } from '$app/stores';
  import { Button, Card, Radio, Label, Textarea, Helper, Alert } from 'flowbite-svelte';
  import { getPollById } from '$lib/data/polls';

  const pollId = $page.params.id;
  const poll = getPollById(pollId);

  let answers: Record<string, string | number> = {};
  let submitted = false;
  let errors: Record<string, string> = {};

  function handleSubmit() {
    errors = {};

    if (poll) {
      for (const question of poll.questions) {
        if (question.required && !answers[question.id]) {
          errors[question.id] = 'This question is required';
        }
      }
    }

    if (Object.keys(errors).length === 0) {
      submitted = true;
      // In a real app, this would submit to an API
      console.log('Survey submitted:', { pollId, answers });
    }
  }
</script>

<svelte:head>
  <title>{poll?.title || 'Survey'} - Pro Growth Maine</title>
</svelte:head>

{#if poll}
  <!-- Header -->
  <section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-2 mb-4">
        <a href="/polls" class="text-green-200 hover:text-white">Polls</a>
        <span class="text-green-400">/</span>
        <span class="text-green-100">{poll.title}</span>
      </div>
      <h1 class="text-3xl font-bold">{poll.title}</h1>
      <p class="mt-4 text-green-100">{poll.description}</p>
      <div class="mt-4 flex items-center gap-4 text-sm">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-green-600 capitalize">
          {poll.category}
        </span>
        <span>{poll.totalResponses.toLocaleString()} responses</span>
      </div>
    </div>
  </section>

  <!-- Survey Form -->
  <section class="py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      {#if submitted}
        <Alert color="green" class="mb-8">
          <span class="font-medium">Thank you for your response!</span>
          Your input helps shape policy recommendations for a better Maine.
        </Alert>
        <div class="text-center">
          <Button href="/polls/{pollId}/results" color="green">View Results</Button>
          <Button href="/polls" color="light" class="ml-4">Take Another Survey</Button>
        </div>
      {:else if poll.status === 'closed'}
        <Alert color="yellow" class="mb-8">
          <span class="font-medium">This survey is closed.</span>
          You can still view the results below.
        </Alert>
        <div class="text-center">
          <Button href="/polls/{pollId}/results" color="green">View Results</Button>
        </div>
      {:else}
        <form on:submit|preventDefault={handleSubmit}>
          <div class="space-y-8">
            {#each poll.questions as question, index}
              <Card>
                <div class="flex items-start gap-4">
                  <span class="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <div class="flex-1">
                    <Label class="text-lg font-medium text-gray-900">
                      {question.text}
                      {#if question.required}
                        <span class="text-red-500">*</span>
                      {/if}
                    </Label>

                    {#if question.type === 'multiple_choice' && question.options}
                      <div class="mt-4 space-y-3">
                        {#each question.options as option}
                          <div class="flex items-center">
                            <Radio
                              name={question.id}
                              value={option}
                              bind:group={answers[question.id]}
                            />
                            <Label class="ml-2">{option}</Label>
                          </div>
                        {/each}
                      </div>
                    {:else if question.type === 'rating' && question.options}
                      <div class="mt-4 flex flex-wrap gap-2">
                        {#each question.options as option, i}
                          <button
                            type="button"
                            class="px-4 py-2 rounded-lg border-2 transition-colors {answers[question.id] === option ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 hover:border-green-300'}"
                            on:click={() => answers[question.id] = option}
                          >
                            {option}
                          </button>
                        {/each}
                      </div>
                    {:else if question.type === 'open_ended'}
                      <Textarea
                        class="mt-4"
                        rows={4}
                        placeholder="Share your thoughts..."
                        bind:value={answers[question.id]}
                      />
                    {:else if question.type === 'ranking' && question.options}
                      <p class="mt-2 text-sm text-gray-500">Select your top choice:</p>
                      <div class="mt-4 space-y-2">
                        {#each question.options as option}
                          <button
                            type="button"
                            class="w-full text-left px-4 py-3 rounded-lg border-2 transition-colors {answers[question.id] === option ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 hover:border-green-300'}"
                            on:click={() => answers[question.id] = option}
                          >
                            {option}
                          </button>
                        {/each}
                      </div>
                    {/if}

                    {#if errors[question.id]}
                      <Helper class="mt-2" color="red">{errors[question.id]}</Helper>
                    {/if}
                  </div>
                </div>
              </Card>
            {/each}
          </div>

          <div class="mt-8 flex justify-between items-center">
            <Button href="/polls" color="light">Cancel</Button>
            <Button type="submit" color="green" size="lg">Submit Response</Button>
          </div>
        </form>
      {/if}
    </div>
  </section>
{:else}
  <section class="py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900">Survey Not Found</h1>
      <p class="mt-4 text-gray-600">The survey you're looking for doesn't exist.</p>
      <Button href="/polls" color="green" class="mt-8">View All Polls</Button>
    </div>
  </section>
{/if}