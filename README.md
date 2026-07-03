# Realtime Chat App

A room-based realtime chat application built using Next.js, Node.js, WebSockets, TypeScript, and Turborepo. Users can create a room or join an existing one using a room ID and exchange messages in real time.

## Screenshots

### Authentication

![Authentication](https://i.postimg.cc/kGNPvD9K/Screenshot-2026-07-03-160802.png)

---

### Home Page

![Home Page](https://i.postimg.cc/XN9Wb15D/Screenshot-2026-07-03-160816.png)

---

### Chat Room

![Chat Room](https://i.postimg.cc/3r2hTfGc/Screenshot-2026-07-03-160913.png)

## Features

- Create a new chat room
- Join an existing room using a room ID
- Real-time messaging with WebSockets
- Room-based communication
- Built with TypeScript
- Monorepo managed with Turborepo

## Tech Stack

**Frontend**

- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**

- Node.js
- Express
- WebSocket (`ws`)

**Database**

- PostgreSQL
- Prisma ORM

## Project Structure

```text
chat_app
├── apps
│   ├── web
│   ├── http-server
│   └── ws-server
├── packages
│   ├── db
│   ├── ui
│   ├── eslint-config
│   └── typescript-config
├── turbo.json
└── package.json
```

## Getting Started

Clone the repository.

```bash
git clone https://github.com/Tarun-saxena/chat_app.git
```

Move into the project directory.

```bash
cd chat_app
```

Install dependencies.

```bash
npm install
```

Start all applications.

```bash
npm run dev
```

The following services will start:

- Next.js frontend
- HTTP server
- WebSocket server

## Usage

- Create a room from the home page.
- Share the generated room ID with another user.
- Join the same room from another browser or device.
- Messages are delivered to everyone connected to that room in real time.

## Future Improvements

- User authentication
- Persistent chat history
- Load previous messages
- Typing indicators
- Online users
- Message timestamps
- Deployment

## Author

Tarun Saxena

GitHub: https://github.com/Tarun-saxena

## License

This project is licensed under the MIT License.
