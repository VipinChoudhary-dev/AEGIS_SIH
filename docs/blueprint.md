# **App Name**: Aegis Demo

## Core Features:

- Mock Login: Implement a username-based login with session storage in ephemeral storage.
- Interactive Map: Display a map using Mapbox/Leaflet, overlaying a heatmap generated from sample geojson points. Clicking a point shows a popup with a sample incident.
- AI Guardian Angel Simulation: Implement a rule: If user pin is inside the 'red heat' zone, a modal appears with a simulated warning and suggested actions. Uses the LLM as a tool for deciding on an appropriate simulated warning.
- Psycho-Safety Simulation: UI toggle 'Enable psycho-safety'. When enabled, a simulated detection API randomly triggers a 'distress detected' state and displays an option to send a Stealth SOS. Clearly marked as simulation.
- Stealth SOS: Implement a hidden button and 'shake simulator' control that, when activated, logs a mock alert to the console.
- Mock NFT Check-in: Show an 'Issue collectible' button that returns a fake token ID and displays a certificate (no real minting).

## Style Guidelines:

- Primary color: Deep sky blue (#3498DB), evokes trust and safety.
- Background color: Light gray (#ECF0F1), for a clean and unobtrusive backdrop.
- Accent color: Emerald green (#2ECC71), signals safety and positive action.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern, machined, objective, neutral look, suitable for headlines or body text.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use simple, clear icons from a set like FontAwesome for alerts, safety features, and user actions.
- Dashboard with a prominent interactive map, and clear panels for each feature.