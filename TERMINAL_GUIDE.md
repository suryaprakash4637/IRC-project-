# Terminal Commands Guide

## For Windows PowerShell/Command Prompt

### Step 1: Install Backend Dependencies

Open your terminal and navigate to the backend folder:

```powershell
cd backend
npm install
```

**If you get an execution policy error**, run this first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try `npm install` again.

### Step 2: Start MongoDB

**Option A: If MongoDB is installed locally:**
- Make sure MongoDB service is running
- Or start it manually: `mongod` (in a separate terminal)

**Option B: If using MongoDB Atlas:**
- Update the `.env` file in backend folder with your Atlas connection string
- No need to start MongoDB locally

### Step 3: Start Backend Server

In the same terminal (backend folder):

```powershell
npm start
```

You should see:
```
Connected to MongoDB
Server is running on port 5000
```

**Keep this terminal window open!**

### Step 4: Install Frontend Dependencies

Open a **NEW terminal window** and navigate to frontend:

```powershell
cd "C:\Users\surya prakash\OneDrive\Documents\Desktop\IRC Project\frontend"
npm install
```

### Step 5: Start Frontend Server

In the frontend terminal:

```powershell
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

---

## Quick Reference

### Terminal 1 (Backend):
```powershell
cd backend
npm install
npm start
```

### Terminal 2 (Frontend):
```powershell
cd frontend
npm install
npm start
```

---

## Troubleshooting

### "npm is not recognized"
- Make sure Node.js is installed
- Restart your terminal after installing Node.js

### "Port 5000 already in use"
- Change PORT in `backend/.env` file to another port (e.g., 5001)
- Update `frontend/src/services/api.js` to use the new port

### "MongoDB connection error"
- Make sure MongoDB is running
- Check your `.env` file has the correct connection string
- For local MongoDB: `mongodb://localhost:27017/studentRecords`

### "Cannot find module"
- Make sure you ran `npm install` in both backend and frontend folders
- Delete `node_modules` folder and run `npm install` again

---

## Alternative: Using Command Prompt (cmd.exe)

If PowerShell gives issues, use Command Prompt instead:

```cmd
cd backend
npm install
npm start
```

Then in a new Command Prompt window:

```cmd
cd frontend
npm install
npm start
```

