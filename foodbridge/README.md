# FoodBridge — SDG 2: Zero Hunger

A frontend-only React project concept inspired by the United Nations Sustainable Development Goal 2 (Zero Hunger). FoodBridge demonstrates how surplus food donors, community kitchens and people looking for food could be connected through a simple platform.

## Tech stack

- React + JavaScript (ES6+)
- Vite
- Tailwind CSS v4 (Vite plugin configured; the visual system also uses custom CSS)
- React Router DOM
- GSAP + ScrollTrigger
- Lenis
- Lucide React

## Pages

- Home — project introduction, how it works, featured listings and impact highlights
- Explore food — searchable and filterable mock food listings with a detail modal
- Donate food — client-side donation form with a confirmation state
- Find a centre — sample community-centre directory and illustrative location panel
- Impact — sample statistics and CSS bar chart
- About — project purpose and SDG 2 context

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this ZIP file.
3. Open the extracted `foodbridge` folder in VS Code.
4. Open the VS Code terminal in that folder and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Important project notes

- This is a **frontend-only academic/demo project**. It has no backend, database, authentication, real donation processing or live inventory.
- Listings, centres and impact figures are sample data in `src/data/mockData.js`. The metrics are illustrative, not verified real-world outcomes.
- The donation form validates in the browser and shows a local success state; it does not submit data anywhere.
- Centre addresses and phone numbers are illustrative demo content. Confirm real details before presenting them as actual services.
- Food images are loaded from Unsplash and therefore require an internet connection. Replace them with locally stored images if offline presentation is required.
- The SDG 2 reference links to the official United Nations Sustainable Development Goals page.

## Folder structure

```text
foodbridge/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Suggested presentation explanation

1. React components split the interface into reusable parts such as the navbar, footer and food cards.
2. React Router handles navigation between the six pages.
3. Mock data is kept separately in `src/data/mockData.js`, making it easy to update the demo content.
4. React state powers the food search, category filters, donation form and food-detail modal.
5. Lenis provides smooth scrolling. GSAP and ScrollTrigger animate reveal elements as the user scrolls.
6. Tailwind CSS is installed and configured through the Vite plugin. The custom stylesheet defines the project's visual design and responsive layouts.
