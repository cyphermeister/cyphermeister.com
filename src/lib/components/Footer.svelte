<script lang="ts">
  import { LEAD_SERVICES, MORE_SERVICES, SITE } from '$lib/site';

  const companyLinks = [
    { label: 'Approach', href: '/approach' },
    { label: 'Insights', href: '/insights' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ] as const;

  const legalLinks = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' }
  ] as const;
</script>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" class="footer-logo">
          <span class="logo-mark">//</span> {SITE.shortName}
        </a>
        <p class="footer-entity">{SITE.legalName}</p>
        <p class="footer-email">
          <a href="mailto:{SITE.contactEmail}" class="mono">{SITE.contactEmail}</a>
        </p>
      </div>

      <div class="footer-col footer-services">
        <h4><a href="/services" class="footer-heading-link">Services</a></h4>
        <ul>
          {#each LEAD_SERVICES as service}
            <li><a href={service.href}>{service.name}</a></li>
          {/each}
        </ul>
        <p class="footer-sublabel">More services</p>
        <ul>
          {#each MORE_SERVICES as service}
            <li><a href={service.href}>{service.name}</a></li>
          {/each}
        </ul>
      </div>

      <div class="footer-col">
        <h4>Navigation</h4>
        <ul>
          {#each companyLinks as link}
            <li><a href={link.href}>{link.label}</a></li>
          {/each}
        </ul>
      </div>

      <div class="footer-col">
        <h4>Legal</h4>
        <!-- TODO(owner): Replace /privacy and /terms with counsel-drafted text. Privacy must cover the contact form fields and email, including requests for a PGP key or Signal contact. -->
        <ul>
          {#each legalLinks as link}
            <li><a href={link.href}>{link.label}</a></li>
          {/each}
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>{SITE.legalName}</p>
      <a href="mailto:{SITE.contactEmail}" class="footer-bottom-email mono">
        {SITE.contactEmail}
      </a>
    </div>
  </div>
</footer>

<style>
  footer {
    padding: 5rem 0 2.5rem;
    border-top: 1px solid var(--border);
    margin-top: auto;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 1.6fr 1fr 0.8fr;
    gap: 3.5rem;
    margin-bottom: 4rem;
  }

  .footer-logo {
    display: inline-block;
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 700;
    color: var(--text-primary);
    text-decoration: none;
  }

  .footer-logo:hover {
    color: var(--text-primary);
  }

  .footer-logo .logo-mark {
    font-family: var(--font-mono);
    color: var(--accent);
  }

  .footer-entity {
    color: var(--text-secondary);
    margin: 0.75rem 0 0.5rem;
    font-size: var(--text-sm);
  }

  .footer-email {
    margin: 0;
    font-size: var(--text-xs);
  }

  .footer-email a {
    color: var(--accent);
  }

  .footer-col h4 {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--text-muted);
    margin-bottom: 1.25rem;
    font-weight: 400;
  }

  .footer-heading-link {
    color: var(--text-muted);
  }

  .footer-heading-link:hover {
    color: var(--accent);
  }

  .footer-sublabel {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--text-muted);
    margin: 1.25rem 0 0.75rem;
  }

  .footer-col ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .footer-col li {
    margin-bottom: 0.6rem;
  }

  .footer-col a {
    color: var(--text-secondary);
    font-size: var(--text-sm);
    transition: color 0.2s ease;
  }

  .footer-col a:hover {
    color: var(--accent);
  }

  .footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem 2rem;
    flex-wrap: wrap;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
    color: var(--text-muted);
    font-size: var(--text-xs);
  }

  .footer-bottom p {
    margin: 0;
  }

  .footer-bottom-email {
    color: var(--text-muted);
  }

  .footer-bottom-email:hover {
    color: var(--accent);
  }

  @media (max-width: 900px) {
    .footer-grid {
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 2.5rem;
    }

    .footer-brand {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 640px) {
    footer {
      padding: 3.5rem 0 2rem;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
