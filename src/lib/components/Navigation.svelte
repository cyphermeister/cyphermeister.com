<script lang="ts">
  import { page } from '$app/state';
  import { LEAD_SERVICES, MORE_SERVICES, SITE, TOP_NAV_LINKS } from '$lib/site';

  let scrolled = $state(false);
  let mobileOpen = $state(false);
  let servicesOpen = $state(false);
  let mobileServicesOpen = $state(false);

  let dropdownRef: HTMLLIElement | undefined = $state();
  let servicesToggleRef: HTMLButtonElement | undefined = $state();

  const pathname = $derived(page.url.pathname);
  const isServicesActive = $derived(pathname === '/services' || pathname.startsWith('/services/'));

  $effect(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 50;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  $effect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  });

  $effect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (servicesOpen && dropdownRef && !dropdownRef.contains(event.target as Node)) {
        servicesOpen = false;
      }
    }

    function handleDocumentKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          servicesOpen = false;
          servicesToggleRef?.focus();
        }
        if (mobileOpen) {
          mobileOpen = false;
        }
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleDocumentKeydown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleDocumentKeydown);
    };
  });

  function closeAllMenus() {
    servicesOpen = false;
    mobileOpen = false;
  }

  function handleDropdownFocusOut(event: FocusEvent) {
    const nextTarget = event.relatedTarget as Node | null;
    if (dropdownRef && (!nextTarget || !dropdownRef.contains(nextTarget))) {
      servicesOpen = false;
    }
  }

  function handleServicesKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      servicesOpen = true;
      requestAnimationFrame(() => {
        const firstLink = dropdownRef?.querySelector<HTMLAnchorElement>('.dropdown-menu a');
        firstLink?.focus();
      });
    } else if (event.key === 'Escape') {
      servicesOpen = false;
      servicesToggleRef?.focus();
    }
  }

  function handleMenuKeydown(event: KeyboardEvent) {
    const links = Array.from(
      dropdownRef?.querySelectorAll<HTMLAnchorElement>('.dropdown-menu a') ?? []
    );
    const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (currentIndex === -1) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      links[(currentIndex + 1) % links.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      links[(currentIndex - 1 + links.length) % links.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  }
</script>

<header class:scrolled>
  <nav class="nav-inner" aria-label="Primary navigation">
    <a href="/" class="logo" onclick={closeAllMenus}>
      <span class="logo-mark">//</span>
      <span class="logo-text">{SITE.shortName}</span>
    </a>

    <ul class="nav-links">
      <li
        class="nav-dropdown"
        bind:this={dropdownRef}
        onmouseenter={() => (servicesOpen = true)}
        onmouseleave={() => (servicesOpen = false)}
        onfocusout={handleDropdownFocusOut}
      >
        <div class="services-trigger">
          <a
            href="/services"
            class:active={isServicesActive}
            aria-current={pathname === '/services' ? 'page' : undefined}
            onkeydown={handleServicesKeydown}
            onclick={() => (servicesOpen = false)}
          >
            Services
          </a>
          <button
            type="button"
            class="dropdown-toggle"
            bind:this={servicesToggleRef}
            aria-expanded={servicesOpen}
            aria-controls="desktop-services-menu"
            aria-label="Toggle Services menu"
            onclick={() => (servicesOpen = !servicesOpen)}
            onkeydown={handleServicesKeydown}
          >
            <svg
              class="chevron"
              class:open={servicesOpen}
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 4.25L6 7.75L9.5 4.25"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <div
          id="desktop-services-menu"
          class="dropdown-menu"
          class:open={servicesOpen}
          role="region"
          aria-label="Services"
        >
          <ul class="dropdown-group">
            {#each LEAD_SERVICES as service}
              <li>
                <a
                  href={service.href}
                  class:active={pathname === service.href}
                  aria-current={pathname === service.href ? 'page' : undefined}
                  onclick={() => (servicesOpen = false)}
                  onkeydown={handleMenuKeydown}
                >
                  {service.name}
                </a>
              </li>
            {/each}
          </ul>

          <div class="dropdown-divider"></div>

          <p class="dropdown-group-label" id="desktop-more-services-label">More services</p>
          <ul class="dropdown-group" aria-labelledby="desktop-more-services-label">
            {#each MORE_SERVICES as service}
              <li>
                <a
                  href={service.href}
                  class:active={pathname === service.href}
                  aria-current={pathname === service.href ? 'page' : undefined}
                  onclick={() => (servicesOpen = false)}
                  onkeydown={handleMenuKeydown}
                >
                  {service.name}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      </li>

      {#each TOP_NAV_LINKS as item}
        <li>
          <a
            href={item.href}
            class:active={pathname === item.href}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            {item.label}
          </a>
        </li>
      {/each}
    </ul>

    <a href={SITE.headerCta.href} class="nav-cta">{SITE.headerCta.label}</a>

    <button
      type="button"
      class="hamburger"
      onclick={() => (mobileOpen = !mobileOpen)}
      aria-label="Toggle menu"
      aria-expanded={mobileOpen}
      aria-controls="mobile-drawer"
    >
      <span class="hamburger-line" class:open={mobileOpen}></span>
      <span class="hamburger-line" class:open={mobileOpen}></span>
    </button>
  </nav>
</header>

<!-- Mobile overlay -->
{#if mobileOpen}
  <button
    type="button"
    class="overlay"
    onclick={closeAllMenus}
    aria-label="Close menu"
  ></button>
{/if}

<!-- Mobile drawer -->
<aside
  id="mobile-drawer"
  class="drawer"
  class:open={mobileOpen}
  aria-label="Mobile navigation"
  aria-hidden={!mobileOpen}
>
  <ul class="drawer-nav">
    <li class="drawer-services">
      <div class="drawer-services-row">
        <a
          href="/services"
          class:active={pathname === '/services'}
          tabindex={mobileOpen ? 0 : -1}
          onclick={closeAllMenus}
        >
          Services
        </a>
        <button
          type="button"
          class="drawer-expand"
          aria-expanded={mobileServicesOpen}
          aria-controls="mobile-services-menu"
          aria-label="Toggle Services menu"
          tabindex={mobileOpen ? 0 : -1}
          onclick={() => (mobileServicesOpen = !mobileServicesOpen)}
        >
          <svg
            class="chevron"
            class:open={mobileServicesOpen}
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2.5 4.25L6 7.75L9.5 4.25"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      {#if mobileServicesOpen}
        <div id="mobile-services-menu" class="drawer-submenu">
          <ul class="drawer-sublist">
            {#each LEAD_SERVICES as service}
              <li>
                <a
                  href={service.href}
                  class:active={pathname === service.href}
                  tabindex={mobileOpen ? 0 : -1}
                  onclick={closeAllMenus}
                >
                  {service.name}
                </a>
              </li>
            {/each}
          </ul>

          <p class="drawer-sublabel" id="mobile-more-services-label">More services</p>
          <ul class="drawer-sublist" aria-labelledby="mobile-more-services-label">
            {#each MORE_SERVICES as service}
              <li>
                <a
                  href={service.href}
                  class:active={pathname === service.href}
                  tabindex={mobileOpen ? 0 : -1}
                  onclick={closeAllMenus}
                >
                  {service.name}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    </li>

    {#each TOP_NAV_LINKS as item}
      <li>
        <a
          href={item.href}
          class:active={pathname === item.href}
          tabindex={mobileOpen ? 0 : -1}
          onclick={closeAllMenus}
        >
          {item.label}
        </a>
      </li>
    {/each}
  </ul>

  <a
    href={SITE.headerCta.href}
    class="btn-primary drawer-cta"
    tabindex={mobileOpen ? 0 : -1}
    onclick={closeAllMenus}
  >
    {SITE.headerCta.label}
  </a>
</aside>

<style>
  header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 1.25rem 0;
    transition: all 0.3s ease;
  }

  header.scrolled {
    background: var(--glass-bg);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    border-bottom: 1px solid var(--border);
    padding: 0.75rem 0;
  }

  .nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 clamp(1.25rem, 4vw, 2.5rem);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
  }

  .logo {
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.15rem;
    flex-shrink: 0;
  }

  .logo-mark {
    font-family: var(--font-mono);
    color: var(--accent);
    font-weight: 700;
    font-size: 1.25rem;
  }

  .logo-text {
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--text-primary);
    letter-spacing: -0.02em;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2.25rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-links > li > a,
  .services-trigger > a {
    color: var(--text-secondary);
    font-weight: 500;
    font-size: var(--text-sm);
    transition: color 0.2s ease;
    text-decoration: none;
    white-space: nowrap;
  }

  .nav-links > li > a:hover,
  .services-trigger > a:hover,
  .nav-links > li > a.active,
  .services-trigger > a.active {
    color: var(--text-primary);
  }

  .nav-dropdown {
    position: relative;
  }

  .services-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }

  .dropdown-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 3px;
    transition: color 0.2s ease;
  }

  .dropdown-toggle:hover {
    color: var(--text-primary);
  }

  .chevron {
    transition: transform 0.2s ease;
  }

  .chevron.open {
    transform: rotate(180deg);
  }

  .dropdown-menu {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: -1rem;
    min-width: 310px;
    background: var(--bg-elevated);
    border: 1px solid var(--border-hover);
    border-radius: 6px;
    padding: 0.85rem 0;
    box-shadow: var(--shadow-lg);
    opacity: 0;
    visibility: hidden;
    transform: translateY(6px);
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      visibility 0.2s ease;
    pointer-events: none;
  }

  /* Bridge hover gap between trigger and dropdown */
  .dropdown-menu::before {
    content: '';
    position: absolute;
    top: -0.75rem;
    left: 0;
    right: 0;
    height: 0.75rem;
  }

  .dropdown-menu.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    pointer-events: auto;
  }

  .dropdown-group {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .dropdown-group a {
    display: block;
    padding: 0.55rem 1.25rem;
    color: var(--text-secondary);
    font-size: var(--text-sm);
    font-weight: 500;
    text-decoration: none;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .dropdown-group a:hover,
  .dropdown-group a:focus-visible,
  .dropdown-group a.active {
    background: var(--accent-subtle);
    color: var(--accent-bright);
  }

  .dropdown-divider {
    height: 1px;
    background: var(--border);
    margin: 0.65rem 1.25rem;
  }

  .dropdown-group-label {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--text-muted);
    margin: 0 0 0.35rem;
    padding: 0 1.25rem;
  }

  .nav-cta {
    font-family: var(--font-body);
    font-size: var(--text-xs);
    font-weight: 600;
    color: var(--bg-void);
    background: var(--accent);
    text-decoration: none;
    letter-spacing: 0.02em;
    padding: 0.6rem 1.15rem;
    border-radius: 4px;
    transition: all 0.2s ease;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .nav-cta:hover {
    background: var(--accent-bright);
    color: var(--bg-void);
  }

  /* Hamburger */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
    z-index: 250;
  }

  .hamburger-line {
    display: block;
    width: 22px;
    height: 1.5px;
    background: var(--text-primary);
    transition: transform 0.3s ease;
    transform-origin: center;
  }

  .hamburger-line.open:first-child {
    transform: translateY(3.75px) rotate(45deg);
  }

  .hamburger-line.open:last-child {
    transform: translateY(-3.75px) rotate(-45deg);
  }

  /* Overlay */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.65);
    border: none;
    padding: 0;
    z-index: 150;
    cursor: pointer;
  }

  /* Drawer */
  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(340px, 88vw);
    background: var(--bg-elevated);
    border-left: 1px solid var(--border);
    z-index: 200;
    padding: 5.5rem 1.75rem 2rem;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }

  .drawer.open {
    transform: translateX(0);
  }

  .drawer-nav {
    list-style: none;
    padding: 0;
    margin: 0 0 2rem 0;
  }

  .drawer-nav > li {
    border-bottom: 1px solid var(--border);
  }

  .drawer-nav > li > a,
  .drawer-services-row > a {
    display: block;
    padding: 1rem 0;
    color: var(--text-secondary);
    font-family: var(--font-display);
    font-size: var(--text-lg);
    font-weight: 500;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .drawer-nav > li > a:hover,
  .drawer-nav > li > a.active,
  .drawer-services-row > a:hover,
  .drawer-services-row > a.active {
    color: var(--accent);
  }

  .drawer-services-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .drawer-services-row > a {
    flex: 1;
  }

  .drawer-expand {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: none;
    border: 1px solid var(--border);
    border-radius: 4px;
    color: var(--text-secondary);
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .drawer-expand:hover {
    border-color: var(--border-accent);
    color: var(--accent);
  }

  .drawer-submenu {
    padding: 0 0 1rem 0.75rem;
  }

  .drawer-sublist {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .drawer-sublist a {
    display: block;
    padding: 0.45rem 0;
    color: var(--text-secondary);
    font-size: var(--text-sm);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .drawer-sublist a:hover,
  .drawer-sublist a.active {
    color: var(--accent-bright);
  }

  .drawer-sublabel {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--text-muted);
    margin: 0.9rem 0 0.35rem;
  }

  .drawer-cta {
    margin-top: auto;
    text-align: center;
    width: 100%;
  }

  @media (max-width: 900px) {
    .nav-links,
    .nav-cta {
      display: none;
    }

    .hamburger {
      display: flex;
    }
  }
</style>
