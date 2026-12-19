# RabTech Task 3 – Semantic HTML5 & Accessible Component Architecture

## Project Overview
This project is an Admin Dashboard developed using HTML5, CSS3, and JavaScript.

The dashboard provides separate pages for Dashboard, Users, Reports, and Settings with a reusable component structure.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Semantic HTML
- Accessible Form Controls

## Project Structure

```text
RabTech_Task3/
│
├── index.html
├── users.html
├── reports.html
├── settings.html
├── style.css
├── script.js
├── component-loader.js
│
├── components/
│   ├── header.html
│   ├── sidebar.html
│   └── footer.html
│
└── README.md
```

## Architecture

### Client
The client contains the HTML pages, CSS styling, and JavaScript functionality.

### Components
Reusable header, sidebar, and footer components are stored separately inside the components folder.

### Scripts
- `component-loader.js` loads reusable components.
- `script.js` handles form validation and dialog interactions.

## Features
- Separate Dashboard, Users, Reports, and Settings pages.
- Reusable header, sidebar, and footer.
- Semantic HTML5 structure.
- Accessible form labels and controls.
- Form validation.
- Help dialog.
- Consistent navigation across pages.

## Local Setup

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if needed.
4. Open `index.html` using Live Server.
5. Navigate through the dashboard pages.

## Testing
- HTML validation performed using W3C Validator.
- Keyboard navigation tested.
- Form validation tested.
- Modal dialog functionality tested.

## Conclusion
This project demonstrates semantic HTML5, accessible components, reusable architecture, and a multi-page admin dashboard.