# SAPSS Procure-to-Pay Cycle Simulator

This is a complete educational project for the **Procure-to-Pay (P2P) full purchasing cycle in SAP MM**. It demonstrates an end-to-end purchasing scenario from purchase requisition to final vendor payment.

## Project Features

- Interactive SAP MM P2P workflow
- Step-wise explanation of PR, RFQ, PO, GR, invoice verification, and payment
- Document flow with sample SAP-style reference numbers
- Three-way match and release strategy controls
- A4 project report PDF with screenshots
- Static web app that runs without external dependencies

## How to Run

Open `index.html` in any modern browser.

No installation is required. If you want to serve it locally, run:

```bash
npx serve .
```

## Folder Structure

```text
sapss-p2p-cycle/
  index.html
  src/
    styles.css
    app.js
  data/
    p2p_scenario.json
  docs/
    Project-Report.html
    SAPSS-P2P-Project-Report.pdf
  assets/
    screenshots/
  scripts/
    build-assets.ps1
```

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Microsoft Edge headless mode for report PDF and screenshot generation

## GitHub Upload

After creating a new public repository on GitHub, push this local project with:

```bash
git remote add origin https://github.com/YOUR_USERNAME/sapss-p2p-cycle.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.
