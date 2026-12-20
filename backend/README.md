# JobTrack – Job Application Tracker

## 1. Project Overview
JobTrack is a MERN stack web application that helps job seekers manage and track their job applications in one place.

## 2. Features
- Add new job applications
- View all applications
- Edit application details
- Delete applications
- Search by company name or role
- Filter applications by status
- Dashboard with application statistics
- Store application data in MongoDB

## 3. Technologies Used
- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- Tools: VS Code, Git, GitHub

## 4. Application Status
- Applied
- Interview
- Selected
- Rejected

## 5. Project Structure
- frontend/ – React frontend
- backend/ – Node.js and Express backend
- backend/models/ – MongoDB models

## 6. Installation and Setup

### Backend
1. Open the backend folder.
2. Run `npm install`.
3. Create a `.env` file and configure:
   `MONGO_URI=your_mongodb_connection_string`
   `PORT=5000`
4. Run `npm run dev`.

### Frontend
1. Open the frontend folder.
2. Run `npm install`.
3. Run `npm run dev`.

## 7. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/jobs | Get all applications |
| POST | /api/jobs | Add an application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

## 8. Testing
Application features should be tested, including adding, editing, deleting, searching, filtering, and data persistence. Actual test results will be documented after verification.

## 9. Code0 Usage
This section will document actual Code0 activities, prompts, generated changes, and independent verification.

## 10. Limitations
- User authentication is not implemented.
- The application currently focuses on basic job application tracking.

## 11. Author
Jeevani