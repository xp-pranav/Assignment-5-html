# Web Development Practical Assignment 5

A comprehensive, student-friendly web development repository built using semantic HTML5, pure CSS, and vanilla JavaScript for college practical assignments.

---

## Project Organization

```
Assignment-5-html/
├── ps1/                     # Problem 1: Responsive Product Cards Website
│   ├── index.html           # HTML markup with responsive product cards
│   ├── style.css            # CSS Grid layout, styling, and media queries
│   ├── script.js            # Vanilla JavaScript button click interactions
│   ├── screenshot-desktop.png # Rendered desktop output screenshot
│   └── README.md            # Detailed documentation for PS1
│
├── ps2/                     # Problem 2: JavaScript LocalStorage Basic Assignment
│   ├── index.html           # Single-page application with form cards (Q1 to Q5)
│   ├── screenshot.png       # Rendered output screenshot
│   └── README.md            # Detailed documentation for PS2
│
├── ps3/                     # Problem 3: College Event Registration Website (TechNova 2026)
│   ├── index.html           # Semantic HTML5 site with multimedia and registration form
│   ├── screenshot.png       # Rendered output screenshot
│   └── README.md            # Detailed documentation for PS3
│
├── ps4/                     # Problem 4: Travel Destination Information Portal (Manali)
│   ├── index.html           # Travel portal with photo gallery, video/audio, and enquiry form
│   ├── screenshot.png       # Rendered output screenshot
│   └── README.md            # Detailed documentation for PS4
│
└── README.md                # Master repository documentation
```

---

## Problem Statements Overview

### 1. Problem Statement 1: Responsive Product Cards Website
- **Focus**: Responsive CSS Grid layout, pure solid colors, and clean student-friendly cards.
- **Key Features**:
  - Responsive 3-column desktop, 2-column tablet, and 1-column mobile grid.
  - Product cards displaying image, title, category, star rating, description, price tag, and action button.
  - Pure vanilla JavaScript "Buy Now" button alert handlers.
- **Preview**:
  
  ![PS1 Output](ps1/screenshot-desktop.png)

---

### 2. Problem Statement 2: JavaScript LocalStorage Basic Assignment
- **Focus**: Client-side web storage operations using native browser `localStorage` APIs.
- **Questions Implemented**:
  - **Q1**: Save Student Name (`localStorage.setItem()`).
  - **Q2**: Retrieve Student Name (`localStorage.getItem()`).
  - **Q3**: Save and Display Email (`setItem()` + `getItem()`).
  - **Q4**: Remove Stored Data (`localStorage.removeItem()`).
  - **Q5**: Save and Retrieve City Name with dual action buttons.
- **Design**: Clean, single-page form card layout with instant DOM feedback messages.
- **Preview**:
  
  ![PS2 Output](ps2/screenshot.png)

---

### 3. Problem Statement 3: College Event Registration Website
- **Focus**: Semantic HTML5 layout, multimedia embedding, and HTML5 form validation.
- **Event Name**: *TechNova 2026* (Annual Inter-College Technical Symposium).
- **Key Features**:
  - Semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`.
  - In-page navigation bar (`Home`, `Events`, `Gallery`, `Register`, `Contact`).
  - 2-day activity schedule table and venue details.
  - Native multimedia: Event poster (`<img>`), promotional video (`<video controls>`), audio welcome message (`<audio controls>`), and embedded Google Map (`<iframe>`).
  - Complete participant registration form with validation (`required`, `minlength`, `maxlength`, `pattern`, `type="email"`, `type="tel"`).
- **Preview**:
  
  ![PS3 Output](ps3/screenshot.png)

---

### 4. Problem Statement 4: Travel Destination Information Portal
- **Focus**: Rich content presentation, photo gallery, audio/video guides, and booking enquiry forms.
- **Destination**: *Manali, Himachal Pradesh*.
- **Key Features**:
  - Detailed destination overview, best time to visit (summer vs. winter), top tourist attractions, and budget tier breakdown.
  - 4-photo responsive gallery using `<figure>` and `<figcaption>`.
  - Native HTML5 travel video player (`<video controls>`), audio guide (`<audio controls>`), and Google Map location (`<iframe>`).
  - Travel package enquiry form with date pickers, number of travelers constraint (`min="1"`, `max="20"`), package selection, accommodation radio buttons, and service checkboxes.
- **Preview**:
  
  ![PS4 Output](ps4/screenshot.png)

---

## How to Run

1. Clone or open the project folder `Assignment-5-html/`.
2. Navigate into any problem statement folder (`ps1`, `ps2`, `ps3`, or `ps4`).
3. Double-click on `index.html` or right-click and choose **Open with** > **Your Preferred Web Browser** (Chrome, Firefox, Edge, Safari).
4. No build steps, dependencies, or local web servers (`npm`, `Node.js`) are required—all code runs natively in the browser.
