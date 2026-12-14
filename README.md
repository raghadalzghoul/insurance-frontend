# Insurance Portal (frontend)

This is the Vue app for my Yasmina assignment. Agents at a real estate agency use it to compare
home insurance prices for a customer, create the policy, send the customer to pay, and follow
the policy after that. The manager can see all the policies and a small report per agent.

It only talks to my Laravel API (separate repo, `insurance-backend`). It never calls Yasmina directly,
except the payment page that the customer opens with the Pay button.

## Running it

You need Node 18+ and the backend running on port 8000.

    npm install
    npm run dev

Then open http://localhost:5173

There is no `.env` for the frontend. Vite forwards `/api` and `/sanctum` to `localhost:8000`
(see `vite.config.js`), so the browser thinks everything is on the same address and the login cookie just works.

## Logins

These come from the backend seeder:

| Role    | Email               | Password |
|---------|---------------------|----------|
| Manager | manager@agency.test | password |
| Agent   | agent1@agency.test  | password |
| Agent   | agent2@agency.test  | password |

## Pages

- **Sign in** - email and password.
- **New quote** (`/prices`) - type the property value, the contents value or both, and you get one card per insurer, cheapest first.
- **New policy** (`/policies/new`) - the customer, building and address form. Type the short address (like `RRRC7866`) and press Look up to fill the address.
  After it's created you see the price and a Pay now button.
- **Payment result** (`/payment-result`) - where Yasmina sends the customer back after paying. It asks the backend for the latest status.
- **Policies** (`/policies`) - table with search (name or ID number), status filter and pages. The manager can also filter by agent.
- **One policy** (`/policies/:id`) - everything we saved, the status, a Refresh button, and the document and invoice links when they're ready.
- **Report** (`/reports/agents`) - manager only. Agents don't see it in the menu, and the router sends them away if they type the URL.
  The real check is in the backend anyway.

## How it's put together

    src/
      api.js            every call to the backend is here
      auth.js           the signed in user, login and logout
      router/index.js   the routes and the guard (signed out -> /login)
      views/            one file per page
      components/       InsurerCard, FormField, StatusBadge

Some choices:

- **axios** for the requests. It sends the cookie and the XSRF token for Sanctum with two settings
  (`withCredentials` and `withXSRFToken`), so I didn't have to handle that myself.
- **No UI library**, just plain CSS. The app is small and simple
- **No state library** (like Pinia). The only shared thing is the signed in user, and a `ref` in `auth.js` is enough for that.
- The login stays after refreshing the page because Sanctum uses a session cookie. Nothing is saved in localStorage.


