# Program 13 – AI-Assisted Shopping Cart

Install: `npm install`

Run: `npm start`


This folder adapts the supplemental AI shopping-cart example at the end of the PDF.
Install: `npm install`. Copy `.env.example` to `.env` and set your OpenAI API key. Run: `npm start`.

Endpoints: GET `/products`; POST `/cart` with `{ "id": 1 }`; GET `/cart`; DELETE `/cart/:id`; GET `/recommend`.
The cart is in memory and resets when the server restarts. Never commit `.env`.
