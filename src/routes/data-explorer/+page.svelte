<script lang="ts">
  import { Button, Card, Badge, Tabs, TabItem, Table, TableBody, TableHead, TableHeadCell, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
  import { dataSources, maineDataPoints, growthMetricsBaseline, calculateBaselineProgress, getMaineVsNationalComparison } from '$lib/data/maine-data';

  const baselineProgress = calculateBaselineProgress();
  const comparisonData = getMaineVsNationalComparison();

  function formatValue(value: number, unit: string): string {
    if (unit === '%') return `${value}%`;
    if (unit === 'USD' || unit === 'billion USD') {
      return value >= 1000 ? `$${(value / 1000).toFixed(1)}K` : `$${value.toLocaleString()}`;
    }
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return value.toLocaleString();
    return value.toString();
  }

  function getComparisonStatus(maine: number, national: number, lowerIsBetter: boolean = false): string {
    const diff = lowerIsBetter ? national - maine : maine - national;
    if (diff > 0) return 'better';
    if (diff < 0) return 'worse';
    return 'same';
  }
</script>

<svelte:head>
  <title>Data Explorer - Pro Growth Maine</title>
</svelte:head>

<!-- Header -->
<section class="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold">Maine Data Explorer</h1>
    <p class="mt-4 text-xl text-green-100 max-w-2xl">
      Explore economic, demographic, and policy data from official Maine and federal sources.
      Use this data to understand the issues and inform your advocacy.
    </p>
  </div>
</section>

<!-- Key Metrics Grid -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Key Maine Metrics</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {#each maineDataPoints as dataPoint}
        <Card class="text-center">
          <p class="text-sm text-gray-500 mb-1">{dataPoint.metric}</p>
          <p class="text-2xl font-bold text-green-700">
            {formatValue(dataPoint.value, dataPoint.unit)}
          </p>
          {#if dataPoint.unit !== 'USD' && dataPoint.unit !== 'billion USD' && !dataPoint.unit.includes('index')}
            <p class="text-xs text-gray-400">{dataPoint.unit}</p>
          {/if}
          {#if dataPoint.comparison?.nationalAverage}
            {@const status = getComparisonStatus(
              dataPoint.value,
              dataPoint.comparison.nationalAverage,
              dataPoint.metric.includes('Tax') || dataPoint.metric.includes('Age')
            )}
            <p class="text-xs mt-2" class:text-green-600={status === 'better'} class:text-red-600={status === 'worse'} class:text-gray-500={status === 'same'}>
              vs. National: {formatValue(dataPoint.comparison.nationalAverage, dataPoint.unit)}
            </p>
          {/if}
        </Card>
      {/each}
    </div>
  </div>
</section>

<!-- Maine vs National Comparison -->
<section class="py-12 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Maine vs. National Average</h2>
    <Card>
      <div class="space-y-6">
        {#each comparisonData as item}
          {@const maineWidth = (item.maine / Math.max(item.maine, item.national)) * 100}
          {@const nationalWidth = (item.national / Math.max(item.maine, item.national)) * 100}
          <div>
            <p class="text-sm font-medium text-gray-700 mb-2">{item.metric}</p>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-16 text-xs text-gray-500">Maine</span>
                <div class="flex-1 bg-gray-100 rounded-full h-4">
                  <div class="bg-green-600 h-4 rounded-full" style="width: {maineWidth}%"></div>
                </div>
                <span class="w-20 text-right text-sm font-medium">{formatValue(item.maine, item.unit)}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-16 text-xs text-gray-500">National</span>
                <div class="flex-1 bg-gray-100 rounded-full h-4">
                  <div class="bg-blue-600 h-4 rounded-full" style="width: {nationalWidth}%"></div>
                </div>
                <span class="w-20 text-right text-sm font-medium">{formatValue(item.national, item.unit)}</span>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </Card>
  </div>
</section>

<!-- Growth Baseline Progress -->
<section class="py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-8">
      <div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Growth Metrics Baseline</h2>
        <p class="text-gray-600 mb-6">
          {growthMetricsBaseline.description}
        </p>

        <Card class="bg-green-50 border-green-200">
          <div class="text-center">
            <p class="text-sm text-gray-600 mb-2">Overall Progress to Target</p>
            <p class="text-5xl font-bold text-green-700">{Math.round(baselineProgress.overall)}%</p>
          </div>
          <div class="mt-6 w-full bg-gray-200 rounded-full h-4">
            <div
              class="bg-green-600 h-4 rounded-full"
              style="width: {baselineProgress.overall}%"
            ></div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Progress by Category</h3>
        <div class="space-y-4">
          {#each Object.entries(baselineProgress.byCategory) as [category, progress]}
            <div>
              <div class="flex justify-between items-center mb-1">
                <span class="text-sm text-gray-700 capitalize">{category.replace('_', ' ')}</span>
                <span class="text-sm font-medium text-gray-900">{Math.round(progress)}%</span>
              </div>
              <div class="w-full bg-gray-100 rounded-full h-2">
                <div
                  class="h-2 rounded-full"
                  class:bg-green-600={progress >= 70}
                  class:bg-yellow-500={progress >= 50 && progress < 70}
                  class:bg-red-500={progress < 50}
                  style="width: {progress}%"
                ></div>
              </div>
            </div>
          {/each}
        </div>
      </Card>
    </div>

    <!-- Baseline Metrics Table -->
    <Card class="mt-8">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Baseline Metrics Details</h3>
      <div class="overflow-x-auto">
        <Table striped>
          <TableHead>
            <TableHeadCell>Metric</TableHeadCell>
            <TableHeadCell>Category</TableHeadCell>
            <TableHeadCell>Current</TableHeadCell>
            <TableHeadCell>Target</TableHeadCell>
            <TableHeadCell>Direction</TableHeadCell>
            <TableHeadCell>Source</TableHeadCell>
          </TableHead>
          <TableBody>
            {#each growthMetricsBaseline.metrics as metric}
              <TableBodyRow>
                <TableBodyCell class="font-medium">{metric.name}</TableBodyCell>
                <TableBodyCell>
                  <Badge color="dark" class="capitalize">{metric.category.replace('_', ' ')}</Badge>
                </TableBodyCell>
                <TableBodyCell>{metric.currentValue} {metric.unit}</TableBodyCell>
                <TableBodyCell>{metric.targetValue} {metric.unit}</TableBodyCell>
                <TableBodyCell>
                  {#if metric.direction === 'higher_is_better'}
                    <span class="text-green-600">Higher is better</span>
                  {:else}
                    <span class="text-blue-600">Lower is better</span>
                  {/if}
                </TableBodyCell>
                <TableBodyCell class="text-sm text-gray-500">{metric.source}</TableBodyCell>
              </TableBodyRow>
            {/each}
          </TableBody>
        </Table>
      </div>
    </Card>
  </div>
</section>

<!-- Data Sources -->
<section class="py-12 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Data Sources</h2>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each dataSources as source}
        <Card>
          <div class="flex items-start justify-between mb-2">
            <Badge color="dark">{source.category}</Badge>
            <Badge color="green" class="capitalize">{source.updateFrequency}</Badge>
          </div>
          <h3 class="text-lg font-semibold text-gray-900">{source.name}</h3>
          <p class="mt-2 text-sm text-gray-600">{source.description}</p>
          <div class="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>Last updated: {new Date(source.lastUpdated).toLocaleDateString()}</span>
            <a href={source.url} target="_blank" rel="noopener noreferrer" class="text-green-600 hover:underline">
              Visit Source
            </a>
          </div>
        </Card>
      {/each}
    </div>
  </div>
</section>