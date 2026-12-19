# Yifan Chen | Personal website

A lightweight bilingual static academic and professional portfolio. No framework, package installation, server, analytics, cookie banner or build step is required.

- English: index.html
- Chinese: zh/index.html
- Shared presentation: assets/style.css
- Shared interactions: assets/main.js

## Preview locally

Run a static server from this directory, or open index.html directly in a browser. For example, use python -m http.server 8000 and visit http://localhost:8000.

## Deploy on GitHub Pages

1. Create a public repository named AnguoCYF.github.io.
2. Place the files in the repository root, retaining the zh and assets subdirectories.
3. In repository Settings > Pages, choose Deploy from a branch, main (or the repository default branch), and / (root).
4. Once the deployment completes, visit https://anguocyf.github.io/.

The Chinese page is served at /zh/. Relative asset and navigation links support GitHub Pages project sites as well.

## Maintenance

Edit both index.html and zh/index.html when updating research, publications, experience or contact details. Publication titles are retained in their original English for citation accuracy. For each publication, keep data-category consistent with its filters: lead, graph, or other. The layout is responsive, and filtering and the illustrative research graph use a small dependency-free script.

The content is based on the December 2026 CV and the public doctoral thesis record. Sensitive personal details and the original CV file are intentionally excluded.
