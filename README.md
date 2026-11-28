# Pulse — Sales Dashboard

A responsive sales dashboard built with plain HTML, CSS, and vanilla JavaScript. It runs in the browser without a framework, package manager, or build step.

## Features

- Search orders by order ID, customer, product, region, or sales channel.
- Filter results by region and date range.
- See filtered revenue, order count, average order value, conversion rate, revenue chart, and channel breakdown.
- Export the currently filtered orders as a CSV file.
- Use `Ctrl+K` or `⌘K` to focus the search field.
- Responsive layout for desktop and mobile screens.

## Run locally

Open `index.html` in a browser, or start a local static server from the project directory:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Dashboard structure and accessible controls |
| `styles.css` | Layout, visual styling, and responsive breakpoints |
| `script.js` | Sample sales data, filtering, rendering, and CSV export |

The dashboard uses illustrative sample data defined in `script.js`; it does not connect to a live store or backend.
