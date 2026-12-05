<script lang="ts">
  import { ALL_SERVICES, SITE } from '$lib/site';

  // TODO(owner): Decide on a real form submission endpoint (currently uses client-side mailto: on static hosting).
  // TODO(owner): Render confirmation message once a backend endpoint exists:
  // "Received. Cyphermeister LLC will reply to the work email provided."

  let organization = $state('');
  let contactName = $state('');
  let workEmail = $state('');
  let selectedServices = $state<string[]>([]);
  let description = $state('');

  function toggleService(serviceName: string) {
    if (selectedServices.includes(serviceName)) {
      selectedServices = selectedServices.filter((name) => name !== serviceName);
    } else {
      selectedServices = [...selectedServices, serviceName];
    }
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const orderedSelected = ALL_SERVICES.map((service) => service.name).filter((name) =>
      selectedServices.includes(name)
    );

    const bodyLines = [
      `Organization: ${organization.trim()}`,
      `Contact name: ${contactName.trim()}`,
      `Work email: ${workEmail.trim()}`,
      `Service of interest: ${orderedSelected.length > 0 ? orderedSelected.join(', ') : 'None selected'}`,
      '',
      'Short description of the system and timeline:',
      description.trim()
    ];

    const mailtoUrl = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(
      'Scoping call request'
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
  }
</script>

<svelte:head>
  <title>Contact Cyphermeister</title>
  <meta
    name="description"
    content="Request a scoping call with Cyphermeister LLC. Describe the system, the service and the timeline. Do not send credentials or vulnerability details."
  />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <h1>Tell Cyphermeister what needs securing</h1>
      <p class="page-sub">
        Send a short description of the system and the timeline. Cyphermeister LLC will reply with
        next steps for scoping.
      </p>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <div class="contact-layout">
      <!-- TODO(owner): Wire this form to a real backend endpoint once chosen; static site currently submits via mailto:. -->
      <form onsubmit={handleSubmit} class="contact-form">
        <div class="form-group">
          <label for="organization">Organization</label>
          <input
            type="text"
            id="organization"
            name="organization"
            bind:value={organization}
            autocomplete="organization"
            required
          />
        </div>

        <div class="form-group">
          <label for="contact-name">Contact name</label>
          <input
            type="text"
            id="contact-name"
            name="contact-name"
            bind:value={contactName}
            autocomplete="name"
            required
          />
        </div>

        <div class="form-group">
          <label for="work-email">Work email</label>
          <input
            type="email"
            id="work-email"
            name="work-email"
            bind:value={workEmail}
            autocomplete="email"
            required
          />
        </div>

        <fieldset class="form-group services-fieldset">
          <legend>Service of interest (select all that apply)</legend>
          <div class="checkbox-grid">
            {#each ALL_SERVICES as service}
              <label class="checkbox-item">
                <input
                  type="checkbox"
                  name="service"
                  value={service.name}
                  checked={selectedServices.includes(service.name)}
                  onchange={() => toggleService(service.name)}
                />
                <span>{service.name}</span>
              </label>
            {/each}
          </div>
        </fieldset>

        <div class="form-group">
          <label for="system-description">Short description of the system and timeline</label>
          <p id="system-description-help" class="field-help">
            A few sentences. What it is, what it connects to, when results are needed.
          </p>
          <textarea
            id="system-description"
            name="description"
            bind:value={description}
            aria-describedby="system-description-help"
            rows="5"
            required
          ></textarea>
        </div>

        <button type="submit" class="btn-primary submit-btn">Request a scoping call</button>
      </form>

      <aside class="contact-sidebar">
        <div class="info-card warning-card">
          <h2>Before you send</h2>
          <p>
            Please do not send sensitive credentials or vulnerability details in the first message.
          </p>
        </div>

        <div class="info-card">
          <h2>Direct contact</h2>
          <p class="direct-email">
            <a href="mailto:{SITE.contactEmail}" class="mono">{SITE.contactEmail}</a>
          </p>
        </div>

        <div class="info-card">
          <h2>Sensitive matters</h2>
          <p>
            For sensitive matters, email
            <a href="mailto:{SITE.contactEmail}">{SITE.contactEmail}</a> to request a PGP key or
            Signal contact.
          </p>
        </div>

        <div class="info-card">
          <h2>Urgent and incident work</h2>
          <p>Urgent and incident work is accepted.</p>
        </div>
      </aside>
    </div>
  </div>
</section>

<style>
  .contact-layout {
    display: grid;
    grid-template-columns: 1.35fr 0.85fr;
    gap: 3rem;
    align-items: start;
  }

  .contact-form {
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2.5rem;
  }

  .form-group {
    margin-bottom: 1.65rem;
  }

  .form-group > label,
  .services-fieldset > legend {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    font-size: var(--text-sm);
    color: var(--text-primary);
  }

  .services-fieldset {
    border: none;
    padding: 0;
    margin-left: 0;
    margin-right: 0;
  }

  .services-fieldset > legend {
    padding: 0;
    margin-bottom: 0.85rem;
  }

  .checkbox-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.65rem;
  }

  .checkbox-item {
    display: flex;
    align-items: flex-start;
    gap: 0.65rem;
    padding: 0.7rem 0.85rem;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
    font-size: var(--text-sm);
    color: var(--text-secondary);
    line-height: 1.4;
    transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
  }

  .checkbox-item:hover {
    border-color: var(--border-hover);
    color: var(--text-primary);
  }

  .checkbox-item:has(input:checked) {
    border-color: var(--border-accent);
    background: var(--accent-subtle);
    color: var(--text-primary);
  }

  .checkbox-item input[type='checkbox'] {
    appearance: auto;
    accent-color: var(--accent);
    width: 1rem;
    height: 1rem;
    margin: 0.15rem 0 0;
    flex-shrink: 0;
    cursor: pointer;
  }

  .field-help {
    font-size: var(--text-xs);
    color: var(--text-secondary);
    margin: 0 0 0.65rem;
    line-height: 1.5;
  }

  .submit-btn {
    width: 100%;
  }

  .contact-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .info-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1.5rem 1.75rem;
  }

  .warning-card {
    border-color: var(--border-accent);
    border-left: 3px solid var(--accent);
    background: var(--accent-subtle);
  }

  .info-card h2 {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--accent);
    font-weight: 400;
    margin-bottom: 0.65rem;
  }

  .info-card p {
    color: var(--text-secondary);
    font-size: var(--text-sm);
    line-height: 1.65;
    margin: 0;
  }

  .warning-card p {
    color: var(--text-primary);
  }

  .direct-email a {
    color: var(--accent);
    font-size: var(--text-sm);
  }

  @media (max-width: 900px) {
    .contact-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .contact-form {
      padding: 1.5rem;
    }

    .checkbox-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
