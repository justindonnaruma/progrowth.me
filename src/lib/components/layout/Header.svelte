<script lang="ts">
  import { page } from '$app/stores';
  import { Navbar, NavBrand, NavLi, NavUl, NavHamburger } from 'flowbite-svelte';

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Polls & Surveys', href: '/polls' },
    { name: 'Analysis', href: '/analysis' },
    { name: 'Legislators', href: '/legislators' },
    { name: 'Data Explorer', href: '/data-explorer' },
    { name: 'Policy', href: '/policy' },
    { name: 'About', href: '/about' },
  ];

  function isActive(href: string): boolean {
    if (href === '/') {
      return $page.url.pathname === '/';
    }
    return $page.url.pathname.startsWith(href);
  }
</script>

<Navbar class="border-b border-gray-200 bg-white sticky top-0 z-50">
  <NavBrand href="/">
    <div class="flex items-center space-x-3">
      <div class="h-10 w-10 rounded-lg bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
        <span class="text-white font-bold text-lg">PG</span>
      </div>
      <div class="hidden sm:block">
        <span class="text-xl font-bold text-green-800">Pro Growth</span>
        <span class="text-xl font-bold text-green-600"> Maine</span>
      </div>
    </div>
  </NavBrand>
  <NavHamburger />
  <NavUl>
    {#each navItems as item}
      <NavLi href={item.href} active={isActive(item.href)} class={isActive(item.href) ? 'text-green-700 font-semibold' : ''}>
        {item.name}
      </NavLi>
    {/each}
  </NavUl>
</Navbar>
