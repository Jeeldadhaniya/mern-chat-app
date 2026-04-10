# MERN Chat App - Client

This is the frontend portion of the MERN Real-Time Chat Application. It is built using **React**, initialized with **Vite**, and styled with **Tailwind CSS v3**.

## Technologies Used
- **React.js**: JavaScript library for building user interfaces.
- **Vite**: Rapid development environment and build tool.
- **React Router v6**: Used for declarative routing (protected and public routes).
- **Socket.io-client**: Connects the frontend to the backend via Websockets for real-time state updates.
- **Axios**: Promised-based HTTP client for the browser, configured to seamlessly inject JWT tokens into outgoing requests.
- **Tailwind CSS (v3)**: Utility-first CSS framework for rapid UI styling, using a premium Dark Mode aesthetic.

## Folder Structure
```text
client/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI elements (UserList, ChatWindow, Modals, etc.)
│   ├── context/            # React Context (AuthContext manages global state & notifications)
│   ├── pages/              # Main view layers (Login, Register, Chat)
│   ├── services/           # Configuration files for Axios api and Socket.io instance
│   ├── App.jsx             # Root component and Routing wrapper
│   ├── index.css           # Global Tailwind imports
│   └── main.jsx            # Application mount point
├── package.json
├── tailwind.config.js      # Tailwind v3 configurations
└── vite.config.js          # Vite configurations
```

## Getting Started

1. Navigate to the `client/` folder.
2. Install dependencies:
   ```bash
   > npm install
   ```
3. Run the development server:
   ```bash
   > npm run dev
   ```

The app should now be running on [http://localhost:5173](http://localhost:5173).

> **Note:** Ensure the backend (`server/`) is running concurrently to use the chat application.
