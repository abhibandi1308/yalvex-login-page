# Yalvex Technologies — Registration Page

A simple, responsive registration page built for the **Yalvex Technologies Private Limited** frontend internship assignment.

## What's Inside

- `index.html` — Page structure, branding, welcome section, registration form, and confirmation view.
- `style.css` — Colors, typography, CSS grid background, Flexbox layout, form styling, and responsive media queries.
- `script.js` — A small 23-line vanilla JavaScript file that handles the confirmation screen after submitting the form.

## Features

- Single-screen split layout on desktop and laptop screens (fits cleanly without scrolling)
- Responsive design for desktop, tablet, and mobile devices
- Subtle cream background with a pure CSS grid and soft green corner gradients
- Hoverable accent grid squares built with CSS only
- Form fields for **Full Name**, **Email Address**, and **Password**
- Native HTML5 form validation (`required`, `type="email"`, and `minlength="8"`)
- Clean **"Account created"** confirmation state with a **Back to registration** button
- No frameworks, no external UI libraries, and no build step

## Why Is `script.js` Included?

The assignment asked for HTML and CSS, and the entire design, layout, grid background, responsiveness, and form validation are built using pure **HTML5 and CSS3**.

The only reason `script.js` is included (just 23 lines of plain JavaScript) is for what happens when someone clicks **Create Account** on a live static site like Vercel:

- Without a backend server, a `POST` form submission on Vercel returns a **`405 Method Not Allowed`** error.
- Using `GET` instead would put the form inputs—including the password—straight into the browser URL bar.

So `script.js` lets the browser's built-in HTML5 validation run first, prevents the page reload/error on valid submission, and shows a friendly confirmation card instead. It does not store data or connect to a real database.

## How to Run Locally

Clone this repository or download the files, then open `index.html` in any web browser.

```bash
git clone https://github.com/abhibandi1308/yalvex-login-page.git
```

## Notes

- Built without a backend server or database, so submitted details are not saved anywhere.
- The geometric **Y** mark and wordmark are minimal design treatments made for this assignment, not claimed as the company's official logo.

## Author

Built by **Abhiram** for the Yalvex Technologies frontend internship assignment.
