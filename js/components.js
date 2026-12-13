/* ESSCO Qatar — shared header and footer components.
   Each page includes <site-header current="..."></site-header> and
   <site-footer></site-footer>; the markup lives only here. */

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "about", label: "About", href: "about.html" },
  { id: "products", label: "Products", href: "products.html" },
  { id: "resources", label: "Resources", href: "resources.html" },
  { id: "certificate", label: "Certificate", href: "certificate.html" },
  { id: "contact", label: "Contact", href: "contact.html" },
];

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const current = this.getAttribute("current");
    const links = NAV_ITEMS.map(
      (item) =>
        `<a class="nav-link${item.id === current ? " nav-link-active" : ""}" href="${item.href}">${item.label}</a>`
    ).join("");
    const panelLinks = NAV_ITEMS.map(
      (item) =>
        `<a class="nav-panel-link${item.id === current ? " nav-panel-link-active" : ""}" href="${item.href}">${item.label}<span class="text-link-arrow">→</span></a>`
    ).join("");

    this.innerHTML = `
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-group">
            <span class="topbar-item"><span class="topbar-dot"></span>Lusail City, Doha, Qatar</span>
            <span class="topbar-item">Fire suppression &amp; fire protection supply</span>
          </div>
          <div class="topbar-group topbar-group-secondary">
            <span class="topbar-item">+974 0000 0000</span>
            <span class="topbar-item">info@yourdomain.qa</span>
          </div>
        </div>
      </div>
      <div class="navbar">
        <div class="container navbar-inner">
          <a class="brand" href="index.html" aria-label="ESSCO Qatar home">
            <span class="brand-logo-box"><img src="images/7.png" alt="ESSCO logo"></span>
            <span class="brand-text">
              <span class="brand-name">ESSCO Qatar</span>
              <span class="brand-sub">Environment Safety &amp; Security Co.</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Main">${links}</nav>
          <div class="nav-actions">
            <a class="button-primary" href="contact.html">Request a Consultation</a>
            <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">
              <span class="nav-toggle-bar"></span>
              <span class="nav-toggle-bar"></span>
              <span class="nav-toggle-bar"></span>
            </button>
          </div>
        </div>
      </div>
      <div class="nav-panel">
        <nav class="container nav-panel-inner" aria-label="Mobile">
          ${panelLinks}
          <a class="button-primary nav-panel-cta" href="contact.html">Request a Consultation</a>
        </nav>
      </div>`;

    const toggle = this.querySelector(".nav-toggle");
    toggle.addEventListener("click", () => {
      const open = this.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const links = NAV_ITEMS.map(
      (item) => `<a class="footer-link" href="${item.href}">${item.label}</a>`
    ).join("");

    this.innerHTML = `
      <footer class="footer">
        <div class="container footer-top">
          <div class="footer-brand">
            <div class="footer-logo">
              <span class="footer-logo-box"><img src="images/7.png" alt="ESSCO logo"></span>
              <span class="footer-name">ESSCO Qatar</span>
            </div>
            <p class="footer-text">Environment Safety and Security Co. supplies water-based fire suppression and fire protection products, including Cold Fire and F500, for industrial, commercial and emergency response applications in Qatar.</p>
          </div>
          <div class="footer-cols">
            <div class="footer-col">
              <p class="footer-heading">Company</p>
              <div class="footer-links">${links}</div>
            </div>
            <div class="footer-col">
              <p class="footer-heading">Products</p>
              <div class="footer-links">
                <a class="footer-link" href="products.html#cold-fire">Cold Fire</a>
                <a class="footer-link" href="products.html#f500">F500</a>
                <a class="footer-link" href="products.html#extinguishers">Extinguishers</a>
                <a class="footer-link" href="products.html#other">Other protection</a>
              </div>
            </div>
            <div class="footer-col footer-col-contact">
              <p class="footer-heading">Contact</p>
              <div class="footer-links">
                <span class="footer-contact-item"><span class="footer-contact-label">Office</span>Lusail City, Doha, Qatar</span>
                <span class="footer-contact-item"><span class="footer-contact-label">Phone</span>+974 0000 0000</span>
                <span class="footer-contact-item"><span class="footer-contact-label">Email</span>info@yourdomain.qa</span>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container footer-bottom-inner">
            <span>© 2026 ESSCO Qatar — Environment Safety and Security Co.</span>
            <span>Product names and logos belong to their respective owners.</span>
          </div>
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
