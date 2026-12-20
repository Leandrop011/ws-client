# WebSocket Client Web App

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![WebSockets](https://img.shields.io/badge/WebSockets-4A4A55?style=for-the-badge&logo=websocket&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Yarn](https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white)

Web client built with **Vite + TypeScript (Vanilla)** that connects in real time to a WebSocket server built with **NestJS** and **Socket.IO**, using a **JSON Web Token (JWT)** to identify the user.

It is used to test the server: it connects with a JWT, shows the connection status, lists the connected clients, sends messages and receives the messages emitted by the server.

> 🔗 **WebSocket server repository:** [Leandrop011/Websocket-app](https://github.com/Leandrop011/Websocket-app)

## Features

- **JWT connection:** an input to enter the JWT and a button to connect. The client does not connect until the button is pressed.
- **Connection status:** shows in real time whether the client is connected to or disconnected from the server.
- **Connected clients:** lists the sockets connected to the server and updates every time someone joins or leaves.
- **Send messages:** a form with an input that emits messages to the server.
- **Receive messages:** listens for the messages emitted by the server and displays them on screen with the full name of the user who sent them.

## Tech Stack

- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Socket.IO Client](https://socket.io/docs/v4/client-api/)
- HTML and CSS

## Requirements

- Node.js 18 or higher
- Yarn
- The [NestJS WebSocket server](https://github.com/Leandrop011/Websocket-app) running
- A valid JWT, obtained from the server

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/Leandrop011/ws-client.git
cd ws-client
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

6. Get a JWT from the server with one of these endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `http://localhost:3000/api/auth/register` | Registers a new user and returns a JWT |
| POST | `http://localhost:3000/api/auth/login` | Logs in and returns a new JWT |

7. Paste the JWT in the input and press the connect button

## Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Starts the development server with hot reload |
| `yarn build` | Builds and bundles the project for production into `dist/` |
| `yarn preview` | Serves the production build locally |

## How It Works

### Connection flow

1. The user enters the JWT in the input and presses the connect button.
2. The client removes the listeners of the previous socket, if there is one.
3. The client opens a new connection and sends the JWT to the server.
4. The server validates the JWT and links the socket to its user.
5. If the same user already had an active connection, the server disconnects the old one.

The client uses a Socket.IO `Manager` to connect to the server and gets a socket from the root namespace (`/`). The JWT is sent in the `authentication` header.

```typescript
import { Manager, Socket } from 'socket.io-client';

let socket: Socket;

const connectToServer = (token: string) => {
  const manager = new Manager('http://localhost:3000/socket.io/socket.io.js', {
    extraHeaders: {
      authentication: token,
    },
  });

  // Remove the listeners of the previous socket, if there is one
  socket?.removeAllListeners();

  socket = manager.socket('/');
  addListeners();
};
```

The socket is a global variable, so the listeners and the message form always use the current connection and not a previous one.

### Events the client listens to

| Event | Payload | Description |
| --- | --- | --- |
| `connect` | | Fired when the client connects to the server. Sets the status to connected |
| `disconnect` | | Fired when the connection is lost or closed by the server. Sets the status to disconnected |
| `clients-updated` | `string[]` | The server sends the updated list of connected clients' ids |
| `message-from-server` | `{ fullName: string, message: string }` | The server sends a message to display on screen with the name of its sender |

### Events the client emits

| Event | Payload | Description |
| --- | --- | --- |
| `message-from-client` | `{ id: string, message: string }` | Sends the text typed in the input to the server |

> Event names must match the ones defined on the server in its `@SubscribeMessage` handlers and `emit` calls.

## Author

**Leandro Pozo**, [GitHub](https://github.com/Leandrop011)