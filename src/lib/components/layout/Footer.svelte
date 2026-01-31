<script lang="ts">
  import { Footer, FooterBrand, FooterLinkGroup, FooterLink, FooterCopyright } from 'flowbite-svelte';
</script>

<Footer class="bg-gray-900 mt-auto">
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <!-- About -->
      <div class="col-span-1 md:col-span-2">
        <div class="flex items-center space-x-3 mb-4">
          <div class="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center">
            <span class="text-white font-bold text-lg">PG</span>
          </div>
          <span class="text-xl font-bold text-white">Pro Growth Maine</span>
        </div>
        <p class="text-gray-400 text-sm max-w-md">
          Dedicated to advocating for the social and economic well-being of
          Maine's residents by supporting small businesses, improving
          education, and reducing the tax burden.
        </p>
        <div class="mt-4 flex items-center text-gray-400 hover:text-white transition-colors">
          <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <a href="mailto:info@progrowth.me">info@progrowth.me</a>
        </div>
      </div>

      <!-- Platform Links -->
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">
          Platform
        </h3>
        <FooterLinkGroup ulClass="space-y-2">
          <FooterLink href="/polls" liClass="text-gray-400 hover:text-white text-sm">Polls & Surveys</FooterLink>
          <FooterLink href="/analysis" liClass="text-gray-400 hover:text-white text-sm">Data Analysis</FooterLink>
          <FooterLink href="/legislators" liClass="text-gray-400 hover:text-white text-sm">Legislators</FooterLink>
          <FooterLink href="/policy" liClass="text-gray-400 hover:text-white text-sm">Policy Recommendations</FooterLink>
        </FooterLinkGroup>
      </div>

      <!-- Resources -->
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">
          Resources
        </h3>
        <FooterLinkGroup ulClass="space-y-2">
          <FooterLink href="/data-explorer" liClass="text-gray-400 hover:text-white text-sm">Maine Data Explorer</FooterLink>
          <FooterLink href="/about" liClass="text-gray-400 hover:text-white text-sm">About Us</FooterLink>
          <FooterLink href="https://data.maine.gov" target="_blank" liClass="text-gray-400 hover:text-white text-sm">Maine Open Data</FooterLink>
          <FooterLink href="https://data.gov" target="_blank" liClass="text-gray-400 hover:text-white text-sm">Data.gov</FooterLink>
        </FooterLinkGroup>
      </div>
    </div>

    <div class="mt-8 pt-8 border-t border-gray-700">
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p class="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Pro Growth Maine. All rights reserved.
        </p>
        <p class="text-gray-400 text-sm">
          Faith &bull; Family &bull; Freedom &bull; Community
        </p>
      </div>
    </div>
  </div>
</Footer>
