# Travel Destination Information Portal (PS4)

A comprehensive travel information website showcasing Manali, Himachal Pradesh, designed with semantic HTML5 and clean CSS styling for a college web development practical assignment.

## Features

- **Semantic Layout**: Structured using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`.
- **Navigation Links**: Links for `Home`, `Destinations`, `Packages`, `Gallery`, and `Contact`.
- **Destination Details (Manali, HP)**:
  - Destination overview and historical context.
  - Best seasons to visit (Summer vs. Winter).
  - Popular tourist attractions (Hadimba Temple, Solang Valley, Rohtang Pass, etc.).
  - Estimated budget breakdown across multiple travel tiers.
  - Practical travel tips and high-altitude advice.
- **Multimedia Sights**:
  - 4-photo responsive travel gallery with `<figure>` and `<figcaption>`.
  - Promotional travel video using `<video controls>`.
  - Audio destination guide using `<audio controls>`.
  - Embedded Google Map of Manali using `<iframe>`.
- **Travel Package Enquiry Form**:
  - Full Name, Email, Phone Number, Number of Travelers (`min`/`max`), and Travel Date.
  - Package tier selection dropdown, accommodation preference radio buttons, and optional service checkboxes.
  - Special requests textarea.
- **HTML5 Input Validation**: Implements `required`, `pattern="[0-9]{10}"`, `min`, `max`, `type="email"`, `type="date"`, and `type="tel"`.

## Output Screenshot

![Travel Portal Output](screenshot.png)

## Project Structure

```
ps4/
├── index.html       # Standalone portal with embedded internal CSS
├── screenshot.png   # Rendered output screenshot
└── README.md        # Documentation and assignment details
```

## How to Run

1. Open the `ps4` folder.
2. Open `index.html` with any web browser.
3. Browse the travel content, interact with media players, and test enquiry form validation.
