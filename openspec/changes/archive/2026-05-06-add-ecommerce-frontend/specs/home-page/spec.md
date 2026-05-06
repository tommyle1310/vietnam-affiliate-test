# Spec: home-page

## Capability
Responsive Home page that renders all template sections and serves as the entry point of the e-commerce application.

---

## ADDED Requirements

### Requirement: Layout Structure
The Home page MUST render the following sections in top-to-bottom order: TopBar, Header (with search and cart), NavBar, HeroBanner, FeaturedCollections, ProductGrid, ProductSpotlight, AwardsSection, StatsSection, NatureScienceSection, NewsSection, Footer.

#### Scenario: All sections present on load
**Given** a user navigates to `/`
**When** the page finishes loading
**Then** all 12 layout regions are visible in the correct top-to-bottom order

---

### Requirement: Product Grid Responsiveness
The product grid MUST display 1 column on viewports `< 640px`, 2 columns on `640px–1023px`, and 4 columns on `≥ 1024px`.

#### Scenario: Mobile layout
**Given** a viewport width of 375 px
**When** the user views the "Most Popular Products" section
**Then** products are arranged in a single column

#### Scenario: Desktop layout
**Given** a viewport width of 1280 px
**When** the user views the "Most Popular Products" section
**Then** products are arranged in four columns

---

### Requirement: Brand Colour Consistency
All interactive elements (CTA buttons, active nav items, footer background) MUST use the brand purple palette (`#6B21A8` / `#3B0764`) and NOT generic blue/grey defaults.

#### Scenario: Add to cart button colour
**Given** any product card on the Home page
**When** the user views the page
**Then** the "Add to cart" button background is brand purple (`#6B21A8`)

---

### Requirement: Image Optimisation
All images on the Home page MUST use `next/image` with an appropriate `alt` attribute and `sizes` prop.

#### Scenario: Hero banner image
**Given** the HeroBanner section
**When** the page is rendered
**Then** the hero image is rendered via `next/image` with a non-empty `alt`

---

### Requirement: Typography
Headings MUST use the `Lexend` font family. Body text MUST use the `Geist` font family. Neither `Inter` nor `Roboto` SHALL appear as the primary font.

#### Scenario: Section heading font
**Given** any section heading (e.g. "Most Popular Products")
**When** the computed style is inspected
**Then** `font-family` resolves to a value containing `"Lexend"`
