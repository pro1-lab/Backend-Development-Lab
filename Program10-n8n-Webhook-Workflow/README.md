# Program 10 – n8n Webhook Workflow

Install: `npm install`

Run: `npm start`


Copy `.env.example` to `.env` and set `N8N_WEBHOOK_URL=http://localhost:5678/webhook-test/test`.
Install/start n8n with `npx n8n`. Create a POST Webhook node with path `test`, connect it to Respond to Webhook, and return JSON:
`{"status":"Success","message":"Data received successfully in n8n!"}`.
Do not commit `.env`.
