# Spec: detail-page

## Capability
Detail page that shares the site layout (Header, NavBar, Footer) with the Home page and displays a labelled `<textarea>` pre-filled with the current `searchQuery` from global state.

---

## ADDED Requirements

### Requirement: Shared Layout
The Detail page at route `/detail` MUST render the same `TopBar`, `Header`, `NavBar`, and `Footer` components as the Home page.

#### Scenario: Header present on Detail page
**Given** a user navigates to `/detail`
**When** the page loads
**Then** the Header (including the search bar and cart icon) is visible

#### Scenario: Footer present on Detail page
**Given** a user navigates to `/detail`
**When** the page loads
**Then** the dark-purple Footer with Quick Links is visible at the bottom

---

### Requirement: Search Result Display
The Detail page MUST render a heading showing the search query value and a `<textarea>` element whose value is the `searchQuery` from the Zustand store.

#### Scenario: Query visible as heading
**Given** `searchQuery` in the store equals `"Reasonable Price"`
**When** the user is on `/detail`
**Then** the page displays the text "Reasonable Price" as a visible heading above the textarea

#### Scenario: Textarea pre-filled
**Given** `searchQuery` in the store equals `"Reasonable Price"`
**When** the user is on `/detail`
**Then** the `<textarea>` element contains the text "Reasonable Price"

---

### Requirement: Empty State
If `searchQuery` is empty, the textarea MUST be empty and the page MUST display a placeholder message such as "No search query entered".

#### Scenario: Direct navigation with no query
**Given** no search has been performed and `searchQuery` is `""`
**When** the user navigates directly to `/detail`
**Then** the textarea is empty and a placeholder message is shown

---

### Requirement: Textarea Dimensions
The `<textarea>` MUST have a minimum height of `300px` and occupy the full content width of its container.

#### Scenario: Textarea sizing
**Given** a desktop viewport
**When** the Detail page is rendered
**Then** the textarea is at least 300 px tall and spans the full column width
