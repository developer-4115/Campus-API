# Platform API

A REST API for managing users, notices, and events, built with Node.js, Express, and Sequelize (PostgreSQL).

## Prerequisites

- Node.js (v14+)
- PostgreSQL

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/developer-4115/Campus-API.git
   cd Campus API
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the root directory and configure the following variables:

```env
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
PORT=3000
```

## Running the Application

Start the server:

```bash
node index.js
```

The server will automatically synchronize the database tables based on the defined models.

## API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - List all users

### Notices
- `POST /notices` - Create a new notice
- `GET /notices` - List all notices

### Events
- `POST /events` - Create a new event
- `GET /events` - List all events
