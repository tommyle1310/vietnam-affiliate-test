# Spec: cart-state

## Capability
Client-side cart counter that persists across page navigation within the session and increments in real-time on each "Add to cart" click.

---

## ADDED Requirements

### Requirement: Cart Counter Increment
Each click of an "Add to cart" button MUST increment `cartCount` by exactly 1 without reloading the page.

#### Scenario: Single click
**Given** `cartCount` is `0`
**When** the user clicks "Add to cart" on one product
**Then** the cart icon badge displays `1` immediately

#### Scenario: Multiple clicks on different products
**Given** `cartCount` is `0`
**When** the user clicks "Add to cart" three times (on any combination of products)
**Then** the cart icon badge displays `3`

---

### Requirement: Cart Count Persists Across Navigation
The `cartCount` MUST retain its value when the user navigates between `/` and `/detail` within the same session.

#### Scenario: Navigation preserves count
**Given** `cartCount` is `2` after adding items on the Home page
**When** the user navigates to `/detail`
**Then** the cart icon badge still displays `2`

---

### Requirement: Cart Badge Visibility
The cart icon in the Header MUST display the current `cartCount` as a numeric value. A count of `0` MUST still be displayed (not hidden).

#### Scenario: Zero count visible
**Given** no items have been added
**When** the user views the Header
**Then** the cart count shows `0`

#### Scenario: Count above single digit
**Given** `cartCount` is `12`
**When** the user views the Header
**Then** the count shows `12` without truncation

---

### Requirement: No Duplicate Store Logic
Cart increment logic MUST live exclusively in the `useCart` hook and the Zustand store. Product card components MUST NOT implement their own count state.

#### Scenario: Single source of truth
**Given** two product cards each with an "Add to cart" button
**When** both buttons are clicked once each
**Then** `cartCount` equals `2` (not tracked per-card)
