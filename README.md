# HTML to React static pages

This repository contains static HTML/CSS mockups for the AgroGestion360 dashboard and inventory views. Styling comes from the shared `tokens.css` design tokens plus page-specific styles.

## Viewing the pages locally
Because these are static pages, you can preview them without any build step.

1. From the project root, start a local server:
   ```bash
   python -m http.server 8000
   ```
2. In a browser, open the page you want to see:
   - Dashboard: <http://localhost:8000/dashboard.html>
   - Inventory: <http://localhost:8000/inventory.html>

You can also open the files directly from disk, but serving them avoids CORS issues if you later add assets loaded via HTTP.

## Assets
Fonts are pulled from Google Fonts over the network. The sidebar logo is inlined as base64 inside the HTML to keep the page self contained.
