<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';
</script>

<ServicePageHero
  title="AI Red Team Harnesses | Cyphermeister"
  description="Custom, repeatable AI red team harnesses from Cyphermeister LLC that probe AI systems and code and keep reviewers on the highest-value findings."
  h1="AI red team harnesses built around your systems"
  subhead="Custom, repeatable harnesses that probe AI systems and code, keeping human reviewers on the highest-value findings."
  intro="Cyphermeister LLC offers AI red team harnesses for the systems an organization builds or runs."
  primaryCta={{ label: 'Discuss AI red team harnesses', href: '/contact' }}
/>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <div class="detail-card product-card">
        <h2>The product</h2>
        <p>
          A Cyphermeister AI red team harness is a custom, repeatable product that probes AI systems
          and code and keeps human review time on the findings that matter.
        </p>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  .product-card {
    max-width: 780px;
  }

  .product-card p {
    color: var(--text-secondary);
    font-size: var(--text-lg);
    line-height: 1.75;
    margin: 0;
  }
</style>
