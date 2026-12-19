# WebSocket Client Web App

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![WebSockets](https://img.shields.io/badge/WebSockets-4A4A55?style=for-the-badge&logo=websocket&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Yarn](https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white)

Web client built with **Vite + TypeScript (Vanilla)** that connects in real time to a WebSocket server built with **NestJS** and **Socket.IO**.

It is used to test the server: it shows the connection status, lists the connected clients, sends messages and receives the messages emitted by the server.

> 🔗 **WebSocket server repository:** [Leandrop011/Websocket-app](https://github.com/Leandrop011/Websocket-app)

## Features

- **Connection status:** shows in real time whether the client is connected to or disconnected from the server.
- **Connected clients:** lists the sockets connected to the server and updates every time someone joins or leaves.
- **Send messages:** a form with an input that emits messages to the server.
- **Receive messages:** listens for the messages emitted by the server and displays them on screen.

## Tech Stack

- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Socket.IO Client](https://socket.io/docs/v4/client-api/)
- HTML and CSS

## Requirements

- Node.js 18 or higher
- Yarn
- The [NestJS WebSocket server](https://github.com/Leandrop011/Websocket-app) running

## Getting Started

1. Clone the repository

```bash
git clone <repository-url>
cd <project-name>
```

2. Install dependencies

```bash
yarn install
```

3. Start the NestJS server by following the instructions in its [repository](https://github.com/Leandrop011/Websocket-app)

4. Run the client in development mode

```bash
yarn dev
```

5. Open the URL shown by Vite in your browser, usually `http://localhost:5173`

## Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Starts the development server with hot reload |
| `yarn build` | Builds and bundles the project for production into `dist/` |
| `yarn preview` | Serves the production build locally |


## How It Works

The client uses a Socket.IO `Manager` to connect to the server and gets a socket from the root namespace (`/`).

```typescript
const manager = new Manager('http://localhost:3000/socket.io/socket.io.js');
const socket = manager.socket('/');
```

### Events the client listens to

| Event | Description |
| --- | --- |
| `connect` | Fired when the client connects to the server. Sets the status to connected |
| `disconnect` | Fired when the connection is lost. Sets the status to disconnected |
| `clients-updated` | The server sends the updated list of connected clients |
| `message-from-server` | The server sends a message to display on screen |

### Events the client emits

| Event | Payload | Description |
| --- | --- | --- |
| `message-from-client` | `{ id: string, message: string }` | Sends the text typed in the input to the server |

> Event names must match the ones defined on the server in its `@SubscribeMessage` handlers and `emit` calls.

## Roadmap

- JWT authentication when connecting to the server
- Show the user's name instead of the socket id

## Author

**Leandro Pozo**, [GitHub](https://github.com/Leandrop011)