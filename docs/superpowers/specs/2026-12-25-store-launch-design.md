# Creator Store: launch finish

**Why:** finalize the store today so real customers in Nepal can order from it.
**Status:** scope and WhatsApp ordering chosen by the owner; this document awaits approval.

## Approaches considered for orders

| Approach | Trade-off |
|---|---|
| **WhatsApp message (chosen)** | No database or accounts, can launch today. The customer must press Send. |
| Email + database | Every order is stored, but needs service accounts and more work. |
| Keep as a demo | No work, but orders never reach the seller. |

## What changes

1. **WhatsApp checkout**
   - The customer fills in the form and presses "Order on WhatsApp". WhatsApp opens with the order ID, items, colours, quantities, shipping, total, name, phone, address and notes filled in.
   - The next screen says the order is not complete until the message is sent. It has "Open WhatsApp again" and "I've sent it" buttons. The cart is kept until "I've sent it" is pressed, so a closed window loses nothing.
   - Phone must be a 10-digit Nepali mobile number starting 97 or 98, with +977 optional.
   - Shipping stays Rs. 100, cash on delivery.
   - The Track page, its links and the browser-saved orders are removed.
2. **Updates:** Next.js to the patched release (16.5.3 or later 16.x), the other flagged packages, and the 2 lint errors.
3. **Real text:** remove demo wording from Home, Checkout, About, Privacy and Returns. The Contact form opens WhatsApp with the message filled in. Privacy text says order details are sent to the seller through WhatsApp.
4. **Photos:** one photo per colour. The current drawings stay until the owner supplies photos.
5. **Colour and photo match:** choosing a colour shows its image; the gallery includes every colour.
6. **Mobile:** two products per row; no shadow from the closed cart; closed cart is not reachable by keyboard.
7. **Finish:** one button style (rounded rectangle), a branded "page not found" screen, and a social sharing image.

Phone number and email move into one settings file, `lib/site.ts`, so each is changed in one place.

## Not included

Online payment, accounts, admin panel, reviews, order tracking, visual redesign.

## Needed from the owner before going live

- Real WhatsApp number (the site has the placeholder 9800000000)
- Confirmation of the contact email
- Product photos

## Done when

- Lint and build pass, and no known critical or high vulnerabilities remain in the shipped packages.
- A test order on desktop and mobile sizes produces the correct WhatsApp message; invalid phone numbers are refused.
- No demo wording remains on any page.

## Left to the builder

Exact wording, message layout, spacing and the look of the sharing image, within the existing style.
