# College Event Registration Website (PS3)

A beginner-friendly event registration website created using semantic HTML5, basic CSS styling, multimedia elements, and standard HTML form validation for a college web development practical assignment.

## Features

- **Semantic Page Structure**: Built using semantic elements including `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`.
- **Navigation Bar**: Quick in-page navigation links (`Home`, `Events`, `Gallery`, `Register`, `Contact`).
- **Event Information**: Displays symposium title (*TechNova 2026*), event overview, a 2-day activity schedule table, and campus venue information.
- **Multimedia Integration**:
  - Event poster image (`<img>`)
  - Promotional video playback (`<video controls>`)
  - Audio welcome message (`<audio controls>`)
  - Embedded Google Maps campus location (`<iframe>`)
- **Interactive Registration Form**:
  - Personal Details: Full Name, Email, Phone Number, College Name, Department.
  - Form Controls: Event selection dropdown, gender radio buttons, technical interest checkboxes, date of birth picker, and student ID upload.
  - Comments / Queries textarea.
- **HTML5 Validation**: Utilizes `required`, `minlength`, `maxlength`, `pattern="[0-9]{10}"`, `type="email"`, and `type="tel"`.

## Output Screenshot

![Event Registration Website Output](screenshot.png)

## Project Structure

```
ps3/
├── index.html       # Complete single-file website with internal CSS styling
├── screenshot.png   # Rendered output screenshot
└── README.md        # Documentation and assignment details
```

## How to Run

1. Open the `ps3` folder.
2. Double-click on `index.html` to open it in any web browser.
3. Test page navigation, multimedia controls, and form validation by submitting the registration form.
