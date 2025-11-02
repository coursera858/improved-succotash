# MERN Todo Application

A full-stack todo application built with MongoDB, Express, React, and Node.js (MERN stack) featuring a modern and beautiful user interface.

## Features

- ✨ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- 📝 Add descriptions to todos
- 🎨 Modern and responsive UI design
- ⚡ Fast and efficient with Vite
- 🔄 Real-time updates

## Tech Stack

**Frontend:**
- React 18
- Vite
- Axios
- Modern CSS with gradients and animations

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled for API access

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation & Setup

### 1. Clone or navigate to the project directory
```bash
cd mern-todo-app
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the backend directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-todo
```

Or use MongoDB Atlas connection string:
```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-todo
```

Start the backend server:
```bash
npm run dev
```

The backend server will run on http://localhost:5000

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd mern-todo-app/frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## Project Structure

```
mern-todo-app/
├── backend/
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── models/
│   │   └── Todo.js        # Todo model/schema
│   ├── routes/
│   │   └── todoRoutes.js  # API routes
│   ├── server.js          # Express server
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main app component
│   │   ├── App.css
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a single todo
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Usage

1. Start MongoDB (if running locally)
2. Start the backend server
3. Start the frontend development server
4. Open http://localhost:3000 in your browser
5. Start adding and managing your todos!

## Development

### Backend Scripts
- `npm start` - Run production server
- `npm run dev` - Run development server with auto-reload

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

MIT

## Author

Built with ❤️ using the MERN stack

