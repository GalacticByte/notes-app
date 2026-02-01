# 📝 Markdown Notes App

A Markdown note-taking application built with React and TypeScript, allowing users to create, edit, delete, and export notes.

[Live Demo](https://notes-app-k7v6.onrender.com/)

![Project Screenshot](./notes-app-screenshot.jpg)

## 🚀 Key Features

- **Markdown Editor:** Write in Markdown and toggle between Edit and Live Preview modes.
- **PDF Export:** Convert your notes to PDF (implemented with **Lazy Loading** for performance).
- **Smart Search:** Real-time filtering with **Debounce** optimization. Note search is handled entirely on the client side using debounced and memoized filtering, avoiding unnecessary network requests for small, fully cached datasets.
- **Responsive Design:** Mobile-first layout with a collapsible sidebar and adaptive toolbar.
- **Dark Theme:** Application uses a dark UI theme implemented with CSS Variables.
- **Robust Error Handling:** Implemented **Error Boundaries** to prevent app crashes and user-friendly Toast notifications.
- **Security:** HTML sanitization using `DOMPurify` to prevent XSS attacks.

## 🛠️ Tech Stack

### Frontend

- **Core:** React, TypeScript, Vite
- **State Management:** React Query (TanStack Query) for server state, React Hooks for local state.
- **Styling:** CSS Modules (scoped styles), CSS Variables (theming).
- **Utilities:**
  - `marked` (Markdown parsing)
  - `dompurify` (Sanitization)
  - `html-to-pdfmake` & `pdfmake` (PDF generation)

### Backend

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB
- **API Design:** OpenAPI 3.0 (Schema-First approach)
- Request and response validation is enforced at runtime using OpenAPI schemas.

## 🏗️ Architecture & Best Practices

1.  **Performance Optimization:**
    - The heavy `pdfmake` library is **lazy-loaded** (dynamic import) only when the user clicks "Export PDF", significantly reducing the initial bundle size.
    - Search input uses a custom `useDebounce` hook to minimize unnecessary re-renders and filtering operations.

2.  **Clean Code & Structure:**
    - **Feature-based architecture** (e.g., `features/Editor`, `features/Sidebar`) for better scalability.
    - **Custom Hooks** (e.g., `useFilteredNotes`, `usePdfExport`) to separate logic from UI components.
    - **Strict TypeScript** typing for props and API responses.

3.  **Resilience:**
    - An **Error Boundary** wraps the Editor component to catch runtime errors (e.g., parsing failures) without crashing the entire application.

4.  **Backend Architecture:**
    - Implements a **Layered Architecture** with clear separation between **Controllers** (HTTP layer), **Services** (Business logic), and **Repositories** (Data access).
    - Uses Mappers to transform raw database documents into clean DTOs, ensuring that the API response strictly matches the OpenAPI definition.
    - While the backend is intentionally kept simple, it follows production-grade patterns to provide a clean and predictable integration layer for the frontend.

## 🔌 API Endpoints

The backend exposes a RESTful API documented via OpenAPI.
Interactive API documentation (Swagger UI) is available at `/api-docs` (Development environment only).

| Method   | Endpoint         | Description        |
| -------- | ---------------- | ------------------ |
| `GET`    | `/api/notes`     | Retrieve all notes |
| `POST`   | `/api/notes`     | Create a new note  |
| `GET`    | `/api/notes/:id` | Get note details   |
| `PUT`    | `/api/notes/:id` | Update a note      |
| `DELETE` | `/api/notes/:id` | Delete a note      |

## 📦 Setup & Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/GalacticByte/notes-app.git
    ```

2.  **Setup Server**

    ```bash
    cd server
    npm install
    # Ensure MongoDB is running and configure .env if necessary
    npm run dev
    ```

3.  **Setup Client**

    ```bash
    cd client
    npm install
    npm run dev
    ```
