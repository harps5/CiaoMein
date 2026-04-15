# Square Online Ordering — Setup Guide

This site is ready for Square Online ordering. Follow these steps to activate it on the `/menu` page.

---

## Step 1 — Create a Square account

1. Go to [squareup.com](https://squareup.com/) and sign up (or sign in if you already have a Square account).
2. From the Square dashboard, click **Online** in the left sidebar.
3. Choose **Pickup & delivery** as your business type when prompted.
4. Fill in the business profile:
   - Business name: **Ciao Mein**
   - Address: **680 Columbia Blvd W, Lethbridge, AB T1K 5J9**
   - Phone: **403-331-3363**
   - Hours: **Wednesday–Sunday, 4:00 PM – 8:00 PM**

---

## Step 2 — Build your menu in Square

1. In the Square dashboard, go to **Items & Orders → Items**.
2. Add each menu item. The items already listed in [`data/menu.json`](./data/menu.json) are a good starting point — match the names, descriptions, prices, and categories.
3. For each item, set:
   - **Name** (e.g., "Ginger Beef")
   - **Price** (e.g., `$19.95`)
   - **Category** (e.g., "Beef")
   - **Description**
   - **Image** (upload a photo when available)
4. Use **Modifiers** for things like spice level or protein swaps.
5. Configure **Pickup** and **Delivery** under **Fulfillment**:
   - Minimum for free delivery: **$70**
   - Delivery radius: **Lethbridge city limits**
6. Set prep times so customers get realistic pickup windows.

---

## Step 3 — Generate the embed code

1. In the Square dashboard, go to **Online → Sharing tools → Embed**.
2. Square will generate an `<iframe>` or `<script>` snippet. It typically looks like:

   ```html
   <div
     id="embedded-online-ordering"
     data-square-online-link="https://ciao-mein.square.site/..."
   ></div>
   <script
     src="https://square.site/embed/embed.js"
     async
   ></script>
   ```

3. **Copy** that full snippet.

---

## Step 4 — Drop the embed into this site

1. Open [`app/menu/page.tsx`](./app/menu/page.tsx).
2. Find this block:

   ```tsx
   <div
     id="square-online-ordering"
     className="min-h-[120px]"
     aria-label="Square Online ordering widget"
   >
     {/*
       SQUARE ONLINE INTEGRATION POINT
       ================================
       Replace the contents of this <div> with the embed snippet ...
     */}
     <div className="flex flex-col items-center gap-4 ...">
       {/* fallback UI */}
     </div>
   </div>
   ```

3. **Replace the fallback `<div>` inside `#square-online-ordering`** with the Square embed snippet. For script tags, use Next.js's `<Script>` component:

   ```tsx
   import Script from "next/script";

   // ...

   <div
     id="square-online-ordering"
     className="min-h-[120px]"
     aria-label="Square Online ordering widget"
   >
     <div
       id="embedded-online-ordering"
       data-square-online-link="https://ciao-mein.square.site/..."
     />
     <Script
       src="https://square.site/embed/embed.js"
       strategy="afterInteractive"
     />
   </div>
   ```

4. Save, redeploy, and test ordering end-to-end before removing the "call to order" fallback.

---

## Step 5 — Test before launch

- [ ] Add one test item to Square and place a test order.
- [ ] Verify the order arrives at the restaurant tablet / email.
- [ ] Confirm pickup time estimates are realistic.
- [ ] Try a delivery order above and below the $70 free-delivery threshold.
- [ ] Test on a phone — the mobile flow is the most important one.

---

## Keeping the menu in sync

The `data/menu.json` file in this repo is the source of truth for the **menu browse** experience on the site (categories, descriptions, fallback pricing). Square is the source of truth for **online ordering**.

**Best practice:** update both at the same time. When you add or remove an item in Square, mirror the change in `data/menu.json` so the browsable menu stays accurate.

---

## Troubleshooting

- **Embed shows a blank box.** Make sure your Square Online site is published, not in draft mode.
- **Styling looks off.** Square's embed comes with its own stylesheet. Tailwind won't override it — that's intentional.
- **Orders aren't coming through.** Check Square's fulfillment settings and that the restaurant's printer/tablet is connected.

For Square-specific help, see [squareup.com/help](https://squareup.com/help) or call Square support.
