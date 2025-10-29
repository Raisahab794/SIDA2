# To-Do List Backend API

A simple and efficient RESTful API for managing to-do tasks. Built with Node.js and Express.

## Features

- ✅ Create new tasks with title and description
- ✅ Edit existing tasks
- ✅ Mark tasks as complete or incomplete
- ✅ Delete tasks
- ✅ Fetch all tasks
- ✅ Filter tasks by completion status
- ✅ In-memory data storage (no database required)
- ✅ RESTful API design
- ✅ CORS enabled
- ✅ JSON response format

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **For development (with auto-reload):**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000` by default.

## API Endpoints

### Base URL
```
http://localhost:3000/api/tasks
```

### 1. Get All Tasks
**GET** `/api/tasks`

Get all tasks or filter by completion status.

**Query Parameters:**
- `status` (optional): Filter tasks by status
  - `completed` - Get only completed tasks
  - `incomplete` - Get only incomplete tasks
  - Omit for all tasks

**Example Requests:**
```bash
# Get all tasks
GET http://localhost:3000/api/tasks

# Get completed tasks only
GET http://localhost:3000/api/tasks?status=completed

# Get incomplete tasks only
GET http://localhost:3000/api/tasks?status=incomplete
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, bread, eggs",
      "completed": false,
      "createdAt": "2025-10-27T10:00:00.000Z",
      "updatedAt": "2025-10-27T10:00:00.000Z"
    },
    {
      "id": 2,
      "title": "Finish report",
      "description": "Complete quarterly report",
      "completed": true,
      "createdAt": "2025-10-27T11:00:00.000Z",
      "updatedAt": "2025-10-27T12:00:00.000Z"
    }
  ]
}
```

### 2. Get Task by ID
**GET** `/api/tasks/:id`

Get a specific task by its ID.

**Example Request:**
```bash
GET http://localhost:3000/api/tasks/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:00:00.000Z"
  }
}
```

### 3. Create a New Task
**POST** `/api/tasks`

Create a new task.

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs"
}
```

**Required Fields:**
- `title` (string): Task title (required)
- `description` (string): Task description (optional)

**Example Request:**
```bash
POST http://localhost:3000/api/tasks
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:00:00.000Z"
  }
}
```

### 4. Update a Task
**PUT** `/api/tasks/:id`

Update an existing task (title, description, or completion status).

**Request Body:**
```json
{
  "title": "Buy groceries and supplies",
  "description": "Milk, bread, eggs, cleaning supplies",
  "completed": true
}
```

**Optional Fields:**
- `title` (string): New task title
- `description` (string): New task description
- `completed` (boolean): Completion status

**Example Request:**
```bash
PUT http://localhost:3000/api/tasks/1
Content-Type: application/json

{
  "title": "Buy groceries and supplies",
  "description": "Milk, bread, eggs, cleaning supplies"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": 1,
    "title": "Buy groceries and supplies",
    "description": "Milk, bread, eggs, cleaning supplies",
    "completed": false,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:30:00.000Z"
  }
}
```

### 5. Mark Task as Complete
**PATCH** `/api/tasks/:id/complete`

Mark a task as complete.

**Example Request:**
```bash
PATCH http://localhost:3000/api/tasks/1/complete
```

**Response:**
```json
{
  "success": true,
  "message": "Task marked as complete",
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": true,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:45:00.000Z"
  }
}
```

### 6. Mark Task as Incomplete
**PATCH** `/api/tasks/:id/incomplete`

Mark a task as incomplete.

**Example Request:**
```bash
PATCH http://localhost:3000/api/tasks/1/incomplete
```

**Response:**
```json
{
  "success": true,
  "message": "Task marked as incomplete",
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:50:00.000Z"
  }
}
```

### 7. Delete a Task
**DELETE** `/api/tasks/:id`

Delete a task permanently.

**Example Request:**
```bash
DELETE http://localhost:3000/api/tasks/1
```

**Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "2025-10-27T10:00:00.000Z",
    "updatedAt": "2025-10-27T10:00:00.000Z"
  }
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Error Codes:
- `400 Bad Request`: Invalid input data
- `404 Not Found`: Task not found
- `500 Internal Server Error`: Server error

## Task Object Structure

```javascript
{
  "id": 1,                                    // Auto-generated unique ID
  "title": "Task title",                      // Task title (required)
  "description": "Task description",          // Task description (optional)
  "completed": false,                         // Completion status (default: false)
  "createdAt": "2025-10-27T10:00:00.000Z",   // Creation timestamp
  "updatedAt": "2025-10-27T10:00:00.000Z"    // Last update timestamp
}
```

## Testing the API

You can test the API using:

### cURL Examples

**Create a task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Buy groceries\",\"description\":\"Milk, bread, eggs\"}"
```

**Get all tasks:**
```bash
curl http://localhost:3000/api/tasks
```

**Get completed tasks:**
```bash
curl http://localhost:3000/api/tasks?status=completed
```

**Update a task:**
```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Updated title\",\"completed\":true}"
```

**Mark as complete:**
```bash
curl -X PATCH http://localhost:3000/api/tasks/1/complete
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

### Using Postman or Thunder Client

1. Import the API endpoints
2. Set the base URL to `http://localhost:3000`
3. Add `/api/tasks` to test different endpoints
4. Set appropriate request methods (GET, POST, PUT, PATCH, DELETE)
5. Add JSON body for POST/PUT requests

## Project Structure

```
SIDA2/
├── controllers/
│   └── taskController.js    # Business logic for task operations
├── models/
│   ├── Task.js              # Task model/schema
│   └── TaskStore.js         # In-memory data store
├── routes/
│   └── taskRoutes.js        # API route definitions
├── server.js                # Express server setup
├── package.json             # Project dependencies
└── README.md               # API documentation
```

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **CORS**: Cross-Origin Resource Sharing middleware
- **UUID**: Unique ID generation (if needed for future enhancements)

## Notes

- This implementation uses **in-memory storage**, meaning data will be lost when the server restarts
- For production use, consider integrating a database (MongoDB, PostgreSQL, etc.)
- All timestamps are stored in ISO 8601 format
- Task IDs are auto-incremented integers



## Author

Ayush

---

**Happy Task Managing! 📝✅**
