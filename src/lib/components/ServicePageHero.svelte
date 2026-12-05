<script lang="ts">
  interface CtaLink {
    label: string;
    href: string;
  }

  interface Props {
    title: string;
    description: string;
    h1: string;
    subhead: string;
    intro: string;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  }

  let { title, description, h1, subhead, intro, primaryCta, secondaryCta }: Props = $props();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <a href="/services" class="eyebrow-link">Services</a>
      <h1>{h1}</h1>
      <p class="page-sub">{subhead}</p>
      <p class="page-intro">{intro}</p>
      <div class="page-actions">
        <a href={primaryCta.href} class="btn-primary">{primaryCta.label}</a>
        {#if secondaryCta}
          <a href={secondaryCta.href} class="btn-secondary">{secondaryCta.label}</a>
        {/if}
      </div>
    </div>
  </div>
</section>
