# Northstar Analytics Dashboard

A responsive, static analytics dashboard built with HTML, CSS Grid, inline SVG, and vanilla JavaScript. It includes sample performance metrics, chart visualizations, an orders table, live-activity cards, responsive navigation, and a contact footer.

## Project entry points

| File | Role |
| --- | --- |
| [`index.html`](./index.html) | Application entry point and page markup. Open this file directly in a browser or serve the folder over HTTP. |
| [`styles.css`](./styles.css) | Dashboard layout, visual styles, chart presentation, and responsive breakpoints. |
| [`script.js`](./script.js) | Mobile navigation behavior and contact-form mailto handling. Loaded at the end of `index.html`. |

There is no package manifest, build step, server-side application, database, or third-party JavaScript dependency.

## Run locally

The simplest option is to open `index.html` in a browser. Alternatively, from this folder, start Python's static file server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/>. This local HTTP server only serves files; it does not add application or API endpoints.

## Routes and in-page destinations

This dashboard is a single HTML page. It does not use a client-side router. The following hash routes navigate to elements on the same page:

| URL | Destination |
| --- | --- |
| `/` or `/index.html` | Dashboard page |
| `/#overview` | Main dashboard |
| `/#performance` | Revenue chart and sales-channel panels |
| `/#orders` | Recent orders panel |
| `/#customers` | Live activity panel |
| `/#contact` | Contact footer and form |
| `/#` | Page top (Northstar brand link) |

These links currently point to hash IDs that do not have matching sections. They are UI placeholders, not implemented pages:

| Placeholder | Link label |
| --- | --- |
| `/#products` | Products |
| `/#integrations` | Integrations |
| `/#settings` | Settings |
| `/#upgrade` | Explore plans |
| `/#all-orders` | View all orders |
| `/#all-activity` | View all activity |

The dashboard's other controls—including the date-range selector, export report, add widget, notifications, help, and workspace/profile menus—are visual/demo controls and are not connected to data or actions.

## External endpoints and links

There are no REST, GraphQL, or application API endpoints in this project.

| Purpose | URL / endpoint | Behavior |
| --- | --- | --- |
| Contact email | `mailto:jaiswarabhishek638@gmail.com` | Opens the visitor's configured email application. |
| LinkedIn | <https://www.linkedin.com/in/abhishek-jaiswar-6ba9a1270/> | Opens the LinkedIn profile in a new tab. |
| GitHub | <https://github.com/jaiswarabhishek638> | Opens the GitHub profile in a new tab. |
| X | <https://x.com/Abhishe28320848> | Opens the X profile in a new tab. |
| Portfolio | <https://codewithoceanabhishek.vercel.app/> | Opens the portfolio site in a new tab. |
| Google Fonts CSS | `https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap` | Loads the DM Sans and Manrope font stylesheets. |
| Google Fonts files | `https://fonts.gstatic.com` | Font-file origin preconnected by the page; font URLs are supplied by Google Fonts CSS. |

External profile links use `target="_blank"` with `rel="noopener noreferrer"`. If Google Fonts are unavailable, the page falls back to local sans-serif fonts.

## Contact form

The footer form is in `index.html` as `#contact-form`; its submit handler is in `script.js`.

- **Fields:** required visitor name and required message.
- **Message area:** four visible rows by default; visitors can resize it vertically.
- **Submit behavior:** JavaScript URL-encodes the entered name and message and opens a `mailto:` draft addressed to `jaiswarabhishek638@gmail.com`. The subject is `Website message from <name>`, and the body includes the name and message.
- **Delivery limitation:** the visitor must have an email application or browser mail handler configured and still press Send there. The site does not transmit or store messages, and the form does not submit to a server.

To send messages directly from the website without opening a mail application, connect the form to a trusted form-processing service or add a server-side email endpoint. Do not put private email-service credentials in client-side files.

## Responsive layout

The dashboard uses CSS Grid for metric cards, chart panels, the orders/activity area, and the footer. The sidebar becomes a dismissible drawer at widths up to `1000px`; the page panels stack on smaller screens, and the KPI and footer layouts adapt further for narrow phones.

Key CSS breakpoints:

- `1600px` and wider: expanded desktop spacing.
- `1180px` and narrower: compact sidebar and metrics.
- `1000px` and narrower: drawer navigation and two-column metric cards.
- `650px` and narrower: stacked dashboard panels and footer sections.
- `380px` and narrower: tighter phone spacing.
- `320px` and narrower: single-column metrics and footer details.

The orders table scrolls within its own container on narrow screens to avoid forcing horizontal scrolling on the page.

## Data and customization

All dashboard metrics, chart paths, channel shares, orders, and activity entries are static sample content in `index.html`; no live analytics data is loaded. Update the markup and SVG chart paths when replacing the sample data. Social destinations and the contact recipient are also set in `index.html`; the recipient is read from the form's `data-recipient` attribute by `script.js`.
