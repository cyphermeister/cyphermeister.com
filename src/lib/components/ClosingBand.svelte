<script lang="ts">
  import { SITE } from '$lib/site';
</script>

<section class="closing-band" aria-labelledby="closing-band-heading">
  <div class="container">
    <div class="closing-inner">
      <div class="closing-copy">
        <h2 id="closing-band-heading">{SITE.closingBand.headline}</h2>
        <p>{SITE.closingBand.line}</p>
      </div>
      <a href={SITE.closingBand.ctaHref} class="btn-primary">
        {SITE.closingBand.ctaLabel}
      </a>
    </div>
  </div>
</section>

<style>
  .closing-band {
    padding: 5.5rem 0;
    border-top: 1px solid var(--border);
    background: linear-gradient(
      180deg,
      rgba(201, 168, 76, 0.03) 0%,
      rgba(16, 16, 24, 0.65) 100%
    );
  }

  .closing-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.5rem;
    flex-wrap: wrap;
  }

  .closing-copy {
    max-width: 620px;
  }

  .closing-band h2 {
    font-size: clamp(1.75rem, 3.5vw, 2.5rem);
    letter-spacing: -0.025em;
    margin-bottom: 0.75rem;
  }

  .closing-band p {
    color: var(--text-secondary);
    font-size: var(--text-lg);
    line-height: 1.65;
    margin: 0;
  }

  @media (max-width: 640px) {
    .closing-band {
      padding: 4rem 0;
    }

    .closing-inner .btn-primary {
      width: 100%;
    }
  }
</style>
