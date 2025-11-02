# Quick Start Guide

Get your MERN Todo app running in 5 minutes!

## Step 1: Install MongoDB

If you don't have MongoDB installed locally:

**Windows:**
- Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongod
```

Or use MongoDB Atlas (cloud) for an easier setup.

## Step 2: Set Up Backend

1. Open terminal and navigate to backend directory:
```bash
cd mern-todo-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
# Windows PowerShell
copy .env.example .env

# Or manually create .env with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-todo
```

4. Start the backend server:
```bash
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB Connected: localhost
```

## Step 3: Set Up Frontend

1. Open a **NEW** terminal window

2. Navigate to frontend directory:
```bash
cd mern-todo-app/frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the frontend server:
```bash
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜ Local: http://localhost:3000/
```

## Step 4: Start Using the App!

1. Open your browser
2. Go to http://localhost:3000
3. Start adding todos!

## Troubleshooting

### Backend Issues

**"MongoDB connection error"**
- Make sure MongoDB is running
- Check your `.env` file has the correct connection string
- For MongoDB Atlas, make sure your IP is whitelisted

**"Port 5000 already in use"**
- Change PORT in `.env` to a different number (e.g., 5001)
- Update `vite.config.js` proxy target to match

### Frontend Issues

**"Cannot connect to backend"**
- Make sure backend server is running
- Check that both servers are on different ports
- Verify proxy settings in `vite.config.js`

**"Blank page"**
- Open browser console (F12) to check for errors
- Make sure you're accessing http://localhost:3000 (not 5000)

## Production Build

### Build Frontend
```bash
cd frontend
npm run build
```

### Start Production Backend
```bash
cd backend
npm start
```

## Need Help?

- Check the main [README.md](README.md) for full documentation
- Review [API.md](API.md) for API endpoint details
- Make sure all prerequisites are installed correctly

Happy coding! 🚀

