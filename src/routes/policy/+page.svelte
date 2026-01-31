<script lang="ts">
  import { Button, Card, Badge, Select, Label } from 'flowbite-svelte';
  import { policyRecommendations } from '$lib/data/policies';
  import type { PolicyRecommendation } from '$lib/types';

  let categoryFilter = 'all';
  let statusFilter = 'all';

  $: filteredPolicies = policyRecommendations.filter((policy) => {
    const matchesCategory = categoryFilter === 'all' || policy.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || policy.status === statusFilter;
    return matchesCategory && matchesStatus;
  });

  const categories = [...new Set(policyRecommendations.map(p => p.category))];
  const statuses = ['proposed', 'in_progress', 'enacted', 'rejected'];

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      tax_reform: 'bg-yellow-100 text-yellow-800',
      business_regulation: 'bg-green-100 text-green-800',
      education: 'bg-blue-100 text-blue-800',
      housing: 'bg-purple-100 text-purple-800',
      healthcare: 'bg-red-100 text-red-800',
      infrastructure: 'bg-orange-100 text-orange-800',
      workforce: 'bg-teal-100 text-teal-800',
      fiscal: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.fiscal;
  }

  function getStatusColor(status: string): 'yellow' | 'blue' | 'green' | 'red' | 'dark' {
    const colors: Record<string, 'yellow' | 'blue' | 'green' | 'red' | 'dark'> = {
      proposed: 'yellow',
      in_progress: 'blue',
      enacted: 'green',
      rejected: 'red',
    };
    return colors[status] || 'dark';
  }

  function getConfidenceColor(level: string): string {
    switch (level) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  }
</script>

<svelte:head>
  <title>Policy Recommendations - Pro Growth Maine</title>
</svelte:head>

<!-- Header -->
<section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold">Policy Recommendations</h1>
    <p class="mt-4 text-xl text-green-100 max-w-2xl">
      Data-driven policy proposals to foster economic growth, reduce tax burden,
      and create opportunities for all Mainers.
    </p>
  </div>
</section>

<!-- Filters -->
<section class="py-6 bg-white border-b sticky top-16 z-40">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <Label class="mb-2">Category</Label>
        <Select bind:value={categoryFilter}>
          <option value="all">All Categories</option>
          {#each categories as category}
            <option value={category}>{category.replace('_', ' ')}</option>
          {/each}
        </Select>
      </div>
      <div>
        <Label class="mb-2">Status</Label>
        <Select bind:value={statusFilter}>
          <option value="all">All Statuses</option>
          {#each statuses as status}
            <option value={status}>{status.replace('_', ' ')}</option>
          {/each}
        </Select>
      </div>
      <div class="flex items-end">
        <p class="text-sm text-gray-600">
          Showing {filteredPolicies.length} of {policyRecommendations.length} recommendations
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Policy Cards -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="space-y-6">
      {#each filteredPolicies as policy}
        <Card class="hover:shadow-lg transition-shadow">
          <div class="flex flex-col lg:flex-row lg:items-start gap-6">
            <!-- Main Content -->
            <div class="flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-3">
                <span class={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(policy.category)}`}>
                  {policy.category.replace('_', ' ')}
                </span>
                <Badge color={getStatusColor(policy.status)} class="capitalize">
                  {policy.status.replace('_', ' ')}
                </Badge>
              </div>

              <h3 class="text-xl font-bold text-gray-900">{policy.title}</h3>
              <p class="mt-2 text-gray-600">{policy.summary}</p>

              {#if policy.sponsors && policy.sponsors.length > 0}
                <div class="mt-4">
                  <span class="text-sm text-gray-500">Sponsors: </span>
                  <span class="text-sm font-medium text-gray-700">{policy.sponsors.join(', ')}</span>
                </div>
              {/if}

              <!-- Supporting Data -->
              {#if policy.supportingData.length > 0}
                <div class="mt-4">
                  <p class="text-sm font-medium text-gray-700 mb-2">Supporting Data:</p>
                  <div class="flex flex-wrap gap-2">
                    {#each policy.supportingData as data}
                      <span class="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                        {data.source}
                      </span>
                    {/each}
                  </div>
                </div>
              {/if}
            </div>

            <!-- Impact Metrics -->
            <div class="lg:w-72 p-4 bg-gray-50 rounded-lg">
              <h4 class="font-semibold text-gray-900 mb-4">Impact Assessment</h4>

              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Economic Impact</span>
                  <span class="text-lg font-bold" class:text-green-600={policy.impact.economicImpact > 0} class:text-red-600={policy.impact.economicImpact < 0}>
                    {policy.impact.economicImpact > 0 ? '+' : ''}{policy.impact.economicImpact}
                  </span>
                </div>

                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Budget Impact</span>
                  <span class="text-sm font-medium" class:text-green-600={policy.impact.budgetImpact > 0} class:text-red-600={policy.impact.budgetImpact < 0}>
                    {policy.impact.budgetImpact > 0 ? '+' : ''}${Math.abs(policy.impact.budgetImpact)}M
                  </span>
                </div>

                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Timeline</span>
                  <span class="text-sm font-medium text-gray-900">{policy.impact.timelineToImpact}</span>
                </div>

                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Confidence</span>
                  <span class={`text-sm font-medium capitalize ${getConfidenceColor(policy.impact.confidenceLevel)}`}>
                    {policy.impact.confidenceLevel}
                  </span>
                </div>

                <div class="pt-3 border-t">
                  <span class="text-xs text-gray-500">Affected: </span>
                  <span class="text-xs text-gray-700">{policy.impact.affectedPopulation}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      {/each}

      {#if filteredPolicies.length === 0}
        <div class="text-center py-12 text-gray-500">
          No policy recommendations match your filters.
        </div>
      {/if}
    </div>
  </div>
</section>

<!-- Methodology -->
<section class="py-12 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 text-center mb-8">Our Policy Development Process</h2>
    <div class="grid md:grid-cols-4 gap-6">
      <Card class="text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <span class="text-xl font-bold text-green-700">1</span>
        </div>
        <h3 class="font-semibold text-gray-900">Research</h3>
        <p class="text-sm text-gray-600 mt-2">
          Analyze data from official sources and citizen surveys
        </p>
      </Card>
      <Card class="text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <span class="text-xl font-bold text-green-700">2</span>
        </div>
        <h3 class="font-semibold text-gray-900">Analysis</h3>
        <p class="text-sm text-gray-600 mt-2">
          Evaluate economic impact and feasibility
        </p>
      </Card>
      <Card class="text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <span class="text-xl font-bold text-green-700">3</span>
        </div>
        <h3 class="font-semibold text-gray-900">Review</h3>
        <p class="text-sm text-gray-600 mt-2">
          Expert and community input shapes recommendations
        </p>
      </Card>
      <Card class="text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <span class="text-xl font-bold text-green-700">4</span>
        </div>
        <h3 class="font-semibold text-gray-900">Advocacy</h3>
        <p class="text-sm text-gray-600 mt-2">
          Work with legislators to advance pro-growth policies
        </p>
      </Card>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="py-12 bg-green-800 text-white">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-2xl font-bold">Have a Policy Idea?</h2>
    <p class="mt-2 text-green-100">We welcome input from Maine citizens and stakeholders.</p>
    <Button href="mailto:info@progrowth.me" size="lg" class="mt-6 bg-white text-green-800 hover:bg-green-50">
      Contact Us
    </Button>
  </div>
</section>