<script lang="ts">
  import LegalDocument from '$lib/components/LegalDocument.svelte';
  import { company, legalDocuments } from '$lib/legal';

  const sections = [
    { id: 'scope', title: 'About Cyphermeister and the Scope of This Policy' },
    { id: 'information', title: 'Information Collected' },
    { id: 'cookies', title: 'Cookies and Tracking Technologies' },
    { id: 'use', title: 'How Information Is Used' },
    { id: 'legal-bases', title: 'Legal Bases for Processing' },
    { id: 'sharing', title: 'How Information Is Shared' },
    { id: 'retention', title: 'Data Retention' },
    { id: 'security', title: 'Security' },
    { id: 'transfers', title: 'International Data Transfers' },
    { id: 'rights', title: 'Your Rights and Choices' },
    { id: 'links', title: 'Links to Other Websites' },
    { id: 'changes', title: 'Changes to This Policy' },
    { id: 'contact', title: 'Contact' }
  ];
</script>

<LegalDocument
  title={legalDocuments.privacy.title}
  description="How Cyphermeister handles personal information on cyphermeister.com across AI security, pentesting, audit and related security services, and AI red team harness products."
  lastUpdated={legalDocuments.privacy.lastUpdated}
  {sections}
>
  <p class="lead">
    This Privacy Policy (the "Policy") describes how {company.legalName} ("{company.shortName}")
    collects, uses, and shares personal information when you visit
    <a href={company.siteUrl}>{company.domain}</a> (the "Website") or communicate with
    {company.shortName}, and the rights and choices available to you.
  </p>

  <aside class="summary" aria-label="Summary of this policy">
    <p class="summary-label">At a glance</p>
    <ul>
      <li>
        The Website sets <strong>no cookies</strong> and uses <strong>no analytics, advertising, or
        tracking</strong> technologies.
      </li>
      <li>
        There are no user accounts. The only personal information {company.shortName} receives from
        visitors is what you choose to send by email, or through PGP-encrypted email or Signal if you
        request those channels.
      </li>
      <li>
        The Website is hosted on GitHub Pages and loads fonts from Google Fonts. Those providers receive
        standard technical data, such as your IP address, when your browser requests the pages and fonts.
      </li>
      <li>
        {company.shortName} <strong>does not sell</strong> personal information, and does not share it
        with third parties for their own marketing.
      </li>
      <li>
        Questions or requests: <a href="mailto:{company.contactEmail}">{company.contactEmail}</a>.
      </li>
    </ul>
  </aside>

  <section id="scope">
    <h2>About Cyphermeister and the Scope of This Policy</h2>
    <p>
      {company.shortName} is a limited liability company organized in the United States that provides AI
      security, pentesting, security audits, cryptographic protocol assessment, application security
      (AppSec), InfraSec assessment, and enterprise AI security policies and process, and offers AI red
      team harnesses as a product. For the purposes of data-protection law, {company.shortName} is the
      controller of the personal information described in this Policy.
    </p>
    <p>
      This Policy applies to personal information {company.shortName} collects through the Website and
      through your communications with {company.shortName}, including as a prospective or current client.
      It does not apply to information that {company.shortName} processes on behalf of a client in the
      course of an engagement; that processing is governed by the applicable engagement agreement.
    </p>
  </section>

  <section id="information">
    <h2>Information Collected</h2>

    <h3>Information you provide</h3>
    <p>
      When you contact {company.shortName} by email or through the contact form on the Website,
      {company.shortName} receives the information you choose to send, including your email address, any
      attachments, and the details requested by the contact form: Organization, Contact name, Work email,
      Service of interest, and a short description of the system and timeline. The contact form does not
      submit anything to the Website or to {company.shortName} servers: it composes a message in your
      own email application, and the message is sent from your email account to
      <a href="mailto:{company.contactEmail}">{company.contactEmail}</a>.
    </p>
    <p>
      For sensitive matters, visitors may email
      <a href="mailto:{company.contactEmail}">{company.contactEmail}</a> to request a PGP key or Signal
      contact rather than sending sensitive credentials or vulnerability details in an initial
      unencrypted message. If you communicate with {company.shortName} using PGP-encrypted email or
      Signal, {company.shortName} receives the contact identifier and message contents you choose to
      share on that channel.
    </p>
    <p>
      If you become a client, {company.shortName} collects the information needed to enter into and
      perform the engagement, such as business contact details, billing and payment information, and the
      information you share with {company.shortName} in the course of the work.
    </p>

    <h3>Information collected automatically</h3>
    <p>
      The Website is a static site with no server-side application code operated by {company.shortName}.
      It is hosted on <strong>GitHub Pages</strong>, a service operated by GitHub, Inc. When you visit
      the Website, your browser automatically sends technical information to GitHub's servers, including
      your IP address, browser type and version, operating system, the pages you request, the referring
      page, and the date and time of your visit. GitHub may log this information to maintain the security
      and integrity of its service and to comply with legal obligations, as described in the
      <a
        href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
        target="_blank"
        rel="noopener noreferrer">GitHub General Privacy Statement</a
      >. {company.shortName} does not receive visitor logs or analytics from GitHub Pages.
    </p>
    <p>
      The Website loads its typefaces from <strong>Google Fonts</strong>, a service operated by Google
      LLC. To deliver the fonts, your browser sends a request, including your IP address and browser
      information, to Google's servers. Google describes how it handles these requests in the
      <a href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noopener noreferrer"
        >Google Fonts privacy FAQ</a
      >
      and the
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
        >Google Privacy Policy</a
      >.
    </p>
    <p>
      {company.shortName} does not collect, and does not have access to, any of this automatically
      transmitted information.
    </p>
  </section>

  <section id="cookies">
    <h2>Cookies and Tracking Technologies</h2>
    <p>
      The Website does not set cookies, does not use local storage or similar technologies to identify or
      track visitors, and does not use any analytics, advertising, session-replay, or social-media
      tracking technologies. Because the Website does not track visitors, it does not display a cookie
      consent banner.
    </p>
    <p>
      To {company.shortName}'s knowledge, neither GitHub Pages nor the Google Fonts API sets cookies when
      serving the Website. Browser "Do Not Track" and Global Privacy Control signals do not change how
      the Website operates, because the Website does not track visitors across websites and
      {company.shortName} does not sell or share personal information.
    </p>
  </section>

  <section id="use">
    <h2>How Information Is Used</h2>
    <p>{company.shortName} uses the personal information described above to:</p>
    <ul>
      <li>
        respond to your inquiries and communicate with you (including providing a PGP key or Signal
        contact upon request);
      </li>
      <li>evaluate, negotiate, enter into, and perform engagements;</li>
      <li>issue invoices, process payments, and maintain business and accounting records;</li>
      <li>
        protect the security and integrity of {company.shortName}'s systems and communications, and
        prevent fraud and abuse;
      </li>
      <li>comply with legal, regulatory, tax, and accounting obligations; and</li>
      <li>establish, exercise, or defend legal claims and enforce {company.shortName}'s agreements.</li>
    </ul>
    <p>
      {company.shortName} does not use personal information for targeted advertising, automated
      decision-making, or profiling, and does not sell it.
    </p>
  </section>

  <section id="legal-bases">
    <h2>Legal Bases for Processing</h2>
    <p>
      If you are located in the European Economic Area, the United Kingdom, or Switzerland,
      {company.shortName} processes your personal information on the following legal bases:
    </p>
    <ul>
      <li>
        <strong>Performance of a contract</strong>, or steps taken at your request before entering into
        one, when {company.shortName} responds to your inquiry about its services or performs an
        engagement;
      </li>
      <li>
        <strong>Legitimate interests</strong>, when {company.shortName} operates and secures the Website,
        communicates with you, and administers its business, provided those interests are not overridden
        by your rights and interests;
      </li>
      <li>
        <strong>Legal obligation</strong>, when {company.shortName} retains records or discloses
        information as required by law; and
      </li>
      <li><strong>Consent</strong>, where you have given it, which you may withdraw at any time.</li>
    </ul>
  </section>

  <section id="sharing">
    <h2>How Information Is Shared</h2>
    <p>{company.shortName} shares personal information only in the following circumstances:</p>
    <ul>
      <li>
        <strong>Service providers.</strong> {company.shortName} uses third-party providers to host the
        Website (GitHub), deliver web fonts (Google), and provide email, messaging, document storage,
        accounting, invoicing, and payment-processing services. These providers process personal
        information only as needed to provide their services to {company.shortName} and are bound by
        contractual or legal obligations regarding its use.
      </li>
      <li>
        <strong>Professional advisers.</strong> {company.shortName} may share information with its
        lawyers, accountants, and other advisers where necessary for them to advise {company.shortName}.
      </li>
      <li>
        <strong>Legal requirements and protection of rights.</strong> {company.shortName} may disclose
        information when required by law, regulation, subpoena, or court order, or when
        {company.shortName} believes disclosure is necessary to protect the rights, property, or safety
        of {company.shortName}, its clients, or others.
      </li>
      <li>
        <strong>Business transfers.</strong> If {company.shortName} is involved in a merger, acquisition,
        financing, reorganization, or sale of all or part of its assets, personal information may be
        transferred as part of that transaction, subject to this Policy.
      </li>
      <li><strong>With your direction or consent.</strong></li>
    </ul>
    <p>
      {company.shortName} does not sell, rent, or trade personal information, and does not share it with
      third parties for their own marketing purposes.
    </p>
  </section>

  <section id="retention">
    <h2>Data Retention</h2>
    <p>
      {company.shortName} retains correspondence for as long as needed to respond to you and for a
      reasonable period afterward to maintain continuity in the business relationship.
      {company.shortName} retains records relating to client engagements for the duration of the
      engagement and afterward for as long as required by applicable tax, accounting, professional, and
      legal record-keeping obligations, or as needed to establish, exercise, or defend legal claims. When
      personal information is no longer needed for these purposes, {company.shortName} deletes or
      anonymizes it.
    </p>
  </section>

  <section id="security">
    <h2>Security</h2>
    <p>
      {company.shortName} takes reasonable administrative, technical, and organizational measures to
      protect personal information against unauthorized access, loss, misuse, or alteration. The Website
      is served over HTTPS. No method of transmission over the internet or of electronic storage is
      completely secure, however, and {company.shortName} cannot guarantee absolute security.
    </p>
  </section>

  <section id="transfers">
    <h2>International Data Transfers</h2>
    <p>
      {company.shortName} is based in the United States, and the service providers described above may
      process personal information in the United States and in other countries whose data-protection laws
      may differ from those of your country. Where required by applicable law, {company.shortName} relies
      on appropriate safeguards for such transfers, such as standard contractual clauses incorporated
      into providers' terms, or on the fact that the transfer is necessary to respond to a request you
      have made or to perform a contract with you.
    </p>
  </section>

  <section id="rights">
    <h2>Your Rights and Choices</h2>
    <p>
      Depending on where you live, you may have some or all of the following rights regarding your
      personal information: to access it; to correct it; to have it deleted; to restrict or object to its
      processing; to receive a copy of it in a portable format; to withdraw consent where processing is
      based on consent; and to lodge a complaint with a data-protection supervisory authority.
    </p>
    <p>
      If you are a California resident, you have the right to know what personal information
      {company.shortName} collects, uses, and discloses about you; to request its deletion or correction;
      and not to be discriminated against for exercising your rights. {company.shortName} does not sell
      or "share" personal information as those terms are defined under California law, and has not done
      so in the preceding twelve months.
    </p>
    <p>
      To exercise any of these rights, contact {company.shortName} at
      <a href="mailto:{company.contactEmail}">{company.contactEmail}</a>. {company.shortName} may need
      to verify your identity before acting on your request, and will respond within the time required by
      applicable law. You may also stop communicating with {company.shortName}, or ask
      {company.shortName} to delete your correspondence, at any time.
    </p>
  </section>

  <section id="links">
    <h2>Links to Other Websites</h2>
    <p>
      The Website may contain links to third-party websites. This Policy does not apply to those
      websites, and {company.shortName} is not responsible for their privacy practices. Visitors should
      review the privacy policy of any third-party website they visit.
    </p>
  </section>

  <section id="changes">
    <h2>Changes to This Policy</h2>
    <p>
      {company.shortName} may update this Policy from time to time. When updated, the revised Policy will
      be posted on this page with an updated "Last updated" date above. If the changes are material,
      {company.shortName} will take reasonable steps to notify current clients, such as by email.
    </p>
  </section>

  <section id="contact">
    <h2>Contact</h2>
    <p>
      If you have questions about this Policy or about how {company.shortName} handles personal
      information, please contact {company.shortName}:
    </p>
    <address>
      <strong>{company.legalName}</strong><br />
      <a href="mailto:{company.contactEmail}">{company.contactEmail}</a>
    </address>
  </section>
</LegalDocument>
