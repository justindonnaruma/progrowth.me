<script lang="ts">
  import { Button, Card } from 'flowbite-svelte';
</script>

<svelte:head>
  <title>About Us - Pro Growth Maine</title>
</svelte:head>

<!-- Hero -->
<section class="bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white py-20">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-4xl font-bold">About Pro Growth Maine</h1>
    <p class="mt-6 text-xl text-green-100">
      Dedicated to advocating for the social and economic well-being of Maine's
      residents by supporting small businesses, improving education, and reducing
      the tax burden.
    </p>
  </div>
</section>

<!-- Mission & Vision -->
<section class="py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid md:grid-cols-2 gap-12">
      <Card class="bg-green-50 border-green-200">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
        <p class="text-gray-700">
          Pro Growth Maine is building a platform to organize data related to the
          issues facing the State of Maine, with the goal of helping legislators
          find real solutions to grow Maine sustainably.
        </p>
        <p class="text-gray-700 mt-4">
          We elevate the voices of Mainers, championing policies and initiatives
          that foster community empowerment, economic liberty, and a prosperous
          future for all.
        </p>
      </Card>

      <Card class="bg-blue-50 border-blue-200">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
        <p class="text-gray-700">
          A thriving Maine where every resident enjoys access to affordable housing,
          quality education and healthcare, and economic opportunities.
        </p>
        <p class="text-gray-700 mt-4">
          We see a state where small businesses flourish, families are supported,
          and public policies reflect the values of faith, family, freedom, and community.
        </p>
      </Card>
    </div>
  </div>
</section>

<!-- Core Values -->
<section class="py-16 bg-gray-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
    <div class="grid md:grid-cols-4 gap-8">
      <div class="text-center">
        <div class="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg class="h-10 w-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900">Faith</h3>
        <p class="mt-2 text-gray-600">
          Grounded in principles that honor our heritage and guide our future
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg class="h-10 w-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900">Family</h3>
        <p class="mt-2 text-gray-600">
          Supporting policies that strengthen families and communities
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg class="h-10 w-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900">Freedom</h3>
        <p class="mt-2 text-gray-600">
          Advocating for economic liberty and individual opportunity
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg class="h-10 w-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900">Community</h3>
        <p class="mt-2 text-gray-600">
          Building stronger communities through local empowerment
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Key Issues -->
<section class="py-16">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-gray-900 text-center mb-4">Key Issues We Address</h2>
    <p class="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
      We focus on the issues that matter most to Maine's economic growth and prosperity
    </p>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-yellow-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-yellow-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Tax Reform</h3>
            <p class="text-sm text-gray-600 mt-1">
              Maine's tax system disproportionately affects the poorest residents.
              The 5.3% base rate kicks in at just $14,600 income.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Small Business</h3>
            <p class="text-sm text-gray-600 mt-1">
              Supporting Maine's small businesses through reduced regulation
              and a more favorable business climate.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Education</h3>
            <p class="text-sm text-gray-600 mt-1">
              Improving educational outcomes and expanding school choice
              options for Maine families.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Housing</h3>
            <p class="text-sm text-gray-600 mt-1">
              Addressing the housing affordability crisis through
              smart zoning reform and development incentives.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-red-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Healthcare</h3>
            <p class="text-sm text-gray-600 mt-1">
              Promoting healthcare transparency and competition
              to reduce costs for Maine families.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0 h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center">
            <svg class="h-6 w-6 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">Fiscal Responsibility</h3>
            <p class="text-sm text-gray-600 mt-1">
              Advocating for responsible state spending and
              sustainable fiscal policies.
            </p>
          </div>
        </div>
      </Card>
    </div>
  </div>
</section>

<!-- Platform Features -->
<section class="py-16 bg-green-800 text-white">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-center mb-12">What We Offer</h2>
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <svg class="h-8 w-8 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </div>
        <h3 class="font-bold text-lg">Citizen Surveys</h3>
        <p class="text-green-200 mt-2 text-sm">
          Participate in surveys that shape policy recommendations
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <svg class="h-8 w-8 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 class="font-bold text-lg">Data Analysis</h3>
        <p class="text-green-200 mt-2 text-sm">
          Explore Maine economic data and policy analysis
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <svg class="h-8 w-8 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 class="font-bold text-lg">Legislator Scores</h3>
        <p class="text-green-200 mt-2 text-sm">
          Track legislator votes on growth-oriented policies
        </p>
      </div>

      <div class="text-center">
        <div class="mx-auto h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <svg class="h-8 w-8 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 class="font-bold text-lg">Policy Research</h3>
        <p class="text-green-200 mt-2 text-sm">
          Data-driven policy recommendations for Maine's future
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Contact -->
<section class="py-16">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-3xl font-bold text-gray-900 mb-4">Get Involved</h2>
    <p class="text-gray-600 mb-8">
      Join us in building a more prosperous Maine. Your voice matters.
    </p>
    <div class="flex flex-col sm:flex-row justify-center gap-4">
      <Button href="/polls" size="lg" color="green">
        Take a Survey
      </Button>
      <Button href="mailto:info@progrowth.me" size="lg" color="light">
        Contact Us
      </Button>
    </div>
    <p class="mt-8 text-gray-500">
      Questions? Email us at <a href="mailto:info@progrowth.me" class="text-green-600 hover:underline">info@progrowth.me</a>
    </p>
  </div>
</section>