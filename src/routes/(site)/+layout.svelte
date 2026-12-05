<script lang="ts">
  import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
  import Navigation from '$lib/components/Navigation.svelte';
  import ClosingBand from '$lib/components/ClosingBand.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();
</script>

<a href="#main-content" class="skip-link">Skip to main content</a>
<AnimatedBackground />
<Navigation />

<main id="main-content">
  {@render children()}
  <ClosingBand />
</main>

<Footer />
