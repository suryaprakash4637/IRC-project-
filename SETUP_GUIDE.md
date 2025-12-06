# Quick Setup Guide

## Step 1: Backend Setup

```bash
cd backend
npm install
npm start
```

**Important:** Make sure MongoDB is running before starting the backend.

If you don't have a `.env` file in the backend folder, create one with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studentRecords
```

## Step 2: Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

## Testing the Application

1. **Add Student:** Click "Add New Student" → Fill form → Submit
2. **View Students:** All students appear in the table on the home page
3. **Edit Student:** Click "Edit" button → Modify details → Update
4. **Delete Student:** Click "Delete" button → Confirm deletion

## Troubleshooting

- **Backend won't start:** Check if MongoDB is running
- **Frontend can't connect:** Ensure backend is running on port 5000
- **Port already in use:** Change PORT in backend/.env file

