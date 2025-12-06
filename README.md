# Student Record Management App

A full-stack MERN (MongoDB, Express, React, Node.js) web application for managing student records with CRUD operations.

## Features

- ✅ Add new student records (studentName, grade, subject)
- ✅ View all students in a table layout
- ✅ Update student details
- ✅ Delete student records
- ✅ Form validation
- ✅ Responsive design
- ✅ Navigation between pages

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Project Structure

```
StudentRecordApp/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddStudent.js
│   │   │   ├── EditStudent.js
│   │   │   ├── StudentList.js
│   │   │   └── StudentList.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory (if not already present):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/studentRecords
   ```
   
   **Note:** If you're using MongoDB Atlas, replace the `MONGODB_URI` with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/studentRecords
   ```

4. Make sure MongoDB is running on your system.

5. Start the backend server:
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   
   The application will open in your browser at `http://localhost:3000`

## API Endpoints

### GET /api/students
Get all students
- **Response:** Array of student objects

### POST /api/students
Add a new student
- **Request Body:**
  ```json
  {
    "studentName": "John Doe",
    "grade": "A",
    "subject": "Mathematics"
  }
  ```
- **Response:** Created student object

### PUT /api/students/:id
Update a student
- **Request Body:**
  ```json
  {
    "studentName": "John Doe",
    "grade": "A+",
    "subject": "Mathematics"
  }
  ```
- **Response:** Updated student object

### DELETE /api/students/:id
Delete a student
- **Response:** Success message with deleted student object

## Student Schema

```javascript
{
  studentName: String (required),
  grade: String (required),
  subject: String (required),
  createdAt: Date (auto-generated)
}
```

## Usage

1. **View Students:** Navigate to the home page to see all student records in a table.

2. **Add Student:** Click "Add New Student" button or navigate to `/add` route. Fill in the form with:
   - Student Name
   - Grade
   - Subject
   Click "Add Student" to save.

3. **Edit Student:** Click the "Edit" button next to any student in the list. Modify the details and click "Update Student".

4. **Delete Student:** Click the "Delete" button next to any student. Confirm the deletion when prompted.

## Validation

- All fields (studentName, grade, subject) are required
- Student name must be at least 2 characters
- Subject must be at least 2 characters
- Real-time validation feedback is provided

## Technologies Used

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB
  - Mongoose
  - CORS
  - dotenv

- **Frontend:**
  - React.js
  - React Router DOM
  - Axios
  - CSS3

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running on your system
- Check the connection string in `.env` file
- For MongoDB Atlas, verify your IP is whitelisted

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: React will prompt to use a different port

### CORS Errors
- Ensure backend is running on port 5000
- Check that CORS is enabled in `server.js`

## Notes

- No authentication is required for this application
- All data is stored in MongoDB
- The application is designed for functionality, not styling (as per requirements)

## Author

Student Record Management App

## License

ISC

