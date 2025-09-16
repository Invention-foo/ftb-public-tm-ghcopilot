# my-monorepo/packages/server/README.md

# My Monorepo Server

This is the server part of the monorepo, built with Express and TypeScript.

## Getting Started

To get started with the server, follow these steps:

1. **Install Dependencies**: Run the following command in the root of the monorepo:

   ```bash
   yarn install
   ```

2. **Run the Server**: To start the server, use the following command:

   ```bash
   yarn workspace server start
   ```

3. **Build the Server**: To build the server, run:

   ```bash
   yarn workspace server build
   ```

## Folder Structure

- `src`: Contains the source code for the server.
  - `controllers`: Contains the controllers for handling requests.
  - `routes`: Contains the route definitions for the application.
  - `types`: Contains TypeScript type definitions.

## Scripts

- `start`: Starts the server in development mode.
- `build`: Compiles the TypeScript code to JavaScript.

## License

This project is licensed under the MIT License.