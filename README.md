# MERN Real-Time Chat App

A full-stack, real-time chat application built with the MERN stack (MongoDB, Express.js, React, Node.js) and Socket.IO.

## Features
- **User Authentication**: Secure JWT-based login and registration.
- **Real-Time Messaging**: Built with Socket.IO for instant delivery.
- **Custom Chat Rooms**: Supports 1-on-1 direct messaging and custom group chats.
- **Dynamic Typing Indicators**: See exactly who is typing in a group chat or 1-on-1 session in real time.
- **Unread Message Badges**: Keep track of missed messages across all your active chats seamlessly.
- **Responsive UI**: A sleek, dark-mode inspired design built using Tailwind CSS v3.

## Project Structure
This repository uses a monorepo structure:
- `client/`: Contains the React.js frontend (built natively with Vite).
- `server/`: Contains the Node.js/Express backend and Socket.IO server.

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed on your machine.

### Installation & Setup

#### 1. Clone the repository
```bash
> git clone <repository-url>
> cd mern-chat-app
```

#### 2. Setup the Server
Open a new terminal and navigate to the `server` directory:
```bash
> cd server
> npm install
```
Create a `.env` file in the `server` directory based on the provided `.env.example` file.
Start the server:
```bash
> npm run dev
```

#### 3. Setup the Client
Open another terminal and navigate to the `client` directory:
```bash
> cd client
> npm install
```
Start the client framework:
```bash
> npm run dev
```

The application should now be running. The frontend will be accessible at `http://localhost:5173` and the backend will start on `http://localhost:5000`.

## Scripts summary
- **`npm run dev`** (in `server/`): Starts the Express/Socket.io backend using Nodemon.
- **`npm run dev`** (in `client/`): Starts the React application using Vite.
