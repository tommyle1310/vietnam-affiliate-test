# Spec: search-mvc

## Capability
MVC-pattern search flow: user types a query in the Header search input on the Home page, submits it, and the application navigates to the Detail page where the query is rendered in a textarea.

---

## ADDED Requirements

### Requirement: Search Input Controlled State
The search `<Input>` in the Header MUST be a controlled component whose value reflects the `inputValue` state managed by the `useSearch` hook, NOT the Zustand store directly.

#### Scenario: Typing updates local state
**Given** the Header search input is empty
**When** the user types "Reasonable Price"
**Then** the input displays "Reasonable Price" character-by-character as the user types

---

### Requirement: Search Submission Triggers Navigation
When the user submits a search (by clicking the search icon button OR pressing the Enter key), the application MUST call `setSearchQuery(inputValue)` to update the Zustand store and then call `router.push('/detail')` to navigate.

#### Scenario: Click submit button
**Given** the search input contains "Skin Care"
**When** the user clicks the search icon button
**Then** `searchQuery` in the store becomes `"Skin Care"` and the URL changes to `/detail`

#### Scenario: Press Enter key
**Given** the search input contains "Skin Care"
**When** the user presses the Enter key
**Then** `searchQuery` in the store becomes `"Skin Care"` and the URL changes to `/detail`

---

### Requirement: Detail Page Reads from Store
The `SearchResult` component on the Detail page MUST read `searchQuery` from the Zustand store via the `useAppStore` hook. It MUST NOT accept the query as a prop or read it from URL params.

#### Scenario: Store-driven rendering
**Given** `searchQuery` in the store is `"Pineapple"`
**When** the Detail page renders
**Then** the textarea displays `"Pineapple"` sourced from the store, not from the URL

---

### Requirement: Empty Query Guard
If the search input is empty when submitted, the application MUST NOT navigate to `/detail`.

#### Scenario: Empty submission blocked
**Given** the search input is empty
**When** the user clicks the search icon
**Then** the application stays on `/` and does not navigate

---

### Requirement: MVC Separation
Search-related business logic MUST reside exclusively in `useSearch` (Controller) and `useAppStore` (Model). The `Header` component (View) MUST only bind to hook-returned values and callbacks with no inline logic.

#### Scenario: No inline logic in Header
**Given** a code review of `Header.tsx`
**When** examining the search submission handler
**Then** the handler is imported from `useSearch`, containing no direct store calls or navigation calls
