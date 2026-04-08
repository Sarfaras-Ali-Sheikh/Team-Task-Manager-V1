# Kanban Board App Walkthrough

Welcome to your Trello-inspired Kanban Board! This application is built using **HTML, CSS, and Vanilla JavaScript**, making it a perfect starting point for learning web development.

## 🚀 How to Preview the App

Since this is a pure frontend project, you don't need any complex setup or servers.

1.  **Open File Explorer** and navigate to:
    `c:\Users\Sarfaras\.gemini\antigravity\scratch\kanban-app`
2.  **Double-click `index.html`**. It will open in your default web browser (Chrome, Edge, etc.).
3.  Alternatively, you can drag the `index.html` file directly into an open browser window.

---

## 🏗️ Project Structure

The project is organized into four main files, each with a specific responsibility:

### 1. [index.html](file:///c:/Users/Sarfaras/.gemini/antigravity/scratch/kanban-app/index.html) (The Dashboard)
This is the "Home" page of your app. It shows your available boards.
-   **Features**: Displays board cards like "Marketing Campaign" and "Product Development".
-   **Navigation**: Clicking a board card takes you to the Kanban workspace (`board.html`).

### 2. [board.html](file:///c:/Users/Sarfaras/.gemini/antigravity/scratch/kanban-app/board.html) (The Workspace)
This is where the magic happens! It represents a single project board.
-   **Structure**: Divided into lists (TO DO, IN PROGRESS, DONE).
-   **Containers**: Each list has a `cards-container` where cards are stored and moved.

### 3. [style.css](file:///c:/Users/Sarfaras/.gemini/antigravity/scratch/kanban-app/style.css) (The Styling)
This file makes the app look professional and clean.
-   **Variables**: Uses CSS variables (`--primary-blue`, `--bg-light`, etc.) for easy theme changes.
-   **Layout**: Uses **CSS Grid** for the dashboard and **Flexbox** for the Kanban lists to ensure a responsive, horizontal flow.
-   **Details**: Includes hover effects, rounded corners, and a "dragging" opacity effect.

### 4. [script.js](file:///c:/Users/Sarfaras/.gemini/antigravity/scratch/kanban-app/script.js) (The Logic)
This is the "brain" that handles user interactions.
-   **Adding Cards/Lists**: Uses `prompt()` to get titles and `document.createElement()` to inject new items into the page.
-   **Drag and Drop**: Implements the HTML5 Drag and Drop API.
    -   `dragstart`: Fades the card when you start moving it.
    -   `dragover`: Allows the lists to accept dropped cards.
    -   `drop`: Moves the card from one list to another.

---

## 🎓 Learning Highlights

-   **Comments**: Every single line of code is commented to explain *what* it does and *why*.
-   **Vanilla JS**: No frameworks like React or Vue are used, giving you a deep understanding of how the web works foundationally.
-   **Local Storage (Coming Soon?)**: Currently, data is not saved after a refresh. This is a great next step for a student to implement!

> [!TIP]
> Try right-clicking on the page in your browser and selecting **"Inspect"** (or press F12). You can see the HTML structure change in real-time as you add cards and drag them around!
