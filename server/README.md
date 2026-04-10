# MERN Chat App - Server

This is the backend portion of the MERN Real-Time Chat Application. It provides a RESTful API built with **Node.js**, **Express**, and **MongoDB**, combined with a **Socket.IO** server for real-time bidirectional event-based communication.

## Technologies Used
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, unopinionated web framework for Node.js.
- **MongoDB & Mongoose**: NoSQL database and Object Data Modeling (ODM) library.
- **Socket.IO**: Enables real-time, bidirectional connection between web clients and servers.
- **JSON Web Tokens (JWT)**: Used for securely transmitting information and API authentication.
- **Bcrypt.js**: Library to hash dynamic passwords securely.

## Folder Structure
```text
server/
├── config/                 # Configuration variables and DB connections
├── controllers/            # Logic routing functions for handling standard HTTP logic requests
├── middleware/             # Express middlewares (Authentication mapping, error handling)
├── models/                 # Mongoose Database Schemas (User, Message, Chat)
├── routes/                 # Express API endpoint definitions
├── sockets/                # Socket.IO connection handling and event routing
├── server.js               # Entry point of the Express application
├── .env.example            # Example structure of Environment Variables 
└── package.json            # Node.js dependencies and scripts
```

## Getting Started

### 1. Environment Variables
Create a `.env` file in this directory based on the `.env.example` structure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern-chat
JWT_SECRET=super_secret_key
CLIENT_URL=http://localhost:5173
```

- `PORT`: The port the server will run on.
- `MONGO_URI`: Connection string for your MongoDB database. By default, it uses a local instance.
- `JWT_SECRET`: A secure string used to sign JSON Web Tokens.
- `CLIENT_URL`: For CORS policy configuration.

### 2. Installation
Navigate to the `server/` directory and install the dependencies:
```bash
> npm install
```

### 3. Run the Server
Use the following command to start the server with auto-reloading enabled via Nodemon:
```bash
> npm run dev
```

The server will be available at [http://localhost:5000](http://localhost:5000).
