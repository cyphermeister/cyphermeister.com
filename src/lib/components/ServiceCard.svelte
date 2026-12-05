<script lang="ts">
  interface Props {
    number?: string;
    title: string;
    description: string;
    href: string;
    variant?: 'lead' | 'compact';
  }

  let { number, title, description, href, variant = 'lead' }: Props = $props();
</script>

<a {href} class="card" class:compact={variant === 'compact'}>
  {#if number && variant === 'lead'}
    <span class="card-number">{number}</span>
  {/if}
  <div class="card-header">
    <h3>{title}</h3>
    <span class="card-arrow" aria-hidden="true">-&gt;</span>
  </div>
  {#if variant === 'lead'}
    <div class="card-rule"></div>
  {/if}
  <p>{description}</p>
</a>

<style>
  .card {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2rem;
    transition: all 0.3s ease;
    position: relative;
    text-decoration: none;
    color: inherit;
  }

  .card.compact {
    padding: 1.5rem;
    background: var(--bg-elevated);
  }

  .card:hover {
    border-color: var(--border-accent);
    background: var(--bg-card-hover);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    color: inherit;
  }

  .card-number {
    font-family: var(--font-mono);
    font-size: var(--text-3xl);
    font-weight: 700;
    color: var(--accent);
    opacity: 0.45;
    line-height: 1;
    display: block;
    margin-bottom: 1.25rem;
    transition: opacity 0.3s ease;
  }

  .card:hover .card-number {
    opacity: 0.85;
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  h3 {
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--text-primary);
    letter-spacing: -0.01em;
    transition: color 0.2s ease;
  }

  .card.compact h3 {
    font-size: var(--text-base);
    margin-bottom: 0.5rem;
  }

  .card:hover h3 {
    color: var(--accent-bright);
  }

  .card-arrow {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-muted);
    flex-shrink: 0;
    padding-top: 0.25rem;
    transition: color 0.2s ease, transform 0.2s ease;
  }

  .card:hover .card-arrow {
    color: var(--accent);
    transform: translateX(3px);
  }

  .card-rule {
    width: 32px;
    height: 1px;
    background: var(--accent);
    margin-bottom: 1rem;
    opacity: 0.5;
    transition: width 0.3s ease, opacity 0.3s ease;
  }

  .card:hover .card-rule {
    width: 48px;
    opacity: 0.85;
  }

  p {
    color: var(--text-secondary);
    line-height: 1.7;
    margin: 0;
    font-size: var(--text-sm);
  }

  .card.compact p {
    font-size: var(--text-sm);
    line-height: 1.6;
  }
</style>
