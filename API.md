# MERN Todo API Documentation

## Base URL
```
http://localhost:5000/api/todos
```

## Endpoints

### 1. Get All Todos
```http
GET /api/todos
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Sample Todo",
    "description": "This is a sample todo description",
    "completed": false,
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
]
```

### 2. Get Single Todo
```http
GET /api/todos/:id
```

**Parameters:**
- `id` - Todo ID

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Sample Todo",
  "description": "This is a sample todo description",
  "completed": false,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z"
}
```

### 3. Create Todo
```http
POST /api/todos
```

**Request Body:**
```json
{
  "title": "New Todo",
  "description": "Optional description"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "New Todo",
  "description": "Optional description",
  "completed": false,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z"
}
```

### 4. Update Todo
```http
PUT /api/todos/:id
```

**Parameters:**
- `id` - Todo ID

**Request Body (all fields optional):**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true,
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T11:00:00.000Z"
}
```

### 5. Delete Todo
```http
DELETE /api/todos/:id
```

**Parameters:**
- `id` - Todo ID

**Response:**
```json
{
  "message": "Todo deleted successfully"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Title is required"
}
```

### 404 Not Found
```json
{
  "message": "Todo not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Something went wrong!"
}
```

## Testing with cURL

### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

### Create Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"This is a test"}'
```

### Update Todo
```bash
curl -X PUT http://localhost:5000/api/todos/:id \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

### Delete Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/:id
```

