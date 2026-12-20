# 🎓 ScholarSync – Student Information & Access Management System

ScholarSync is a RESTful backend application built using **Node.js, Express.js and MongoDB** to manage student records securely. It provides student CRUD operations, user authentication, JWT-based authorization, role management and input validation.

## 🚀 Features

- **Student Management:** Create, retrieve, update and delete student records.
- **User Registration:** Register new users with secure password hashing.
- **User Login:** Authenticate users using email and password.
- **JWT Authentication:** Secure protected API endpoints using JSON Web Tokens.
- **Role-Based Authorization:** Differentiate between Admin and Student permissions.
- **Password Security:** Hash passwords using bcrypt.
- **Input Validation:** Validate student information before creating or updating records.
- **MongoDB Integration:** Store and manage data using MongoDB and Mongoose.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| Bcrypt | Password hashing |
| dotenv | Environment variable management |
| Postman | API testing |

## 📁 Project Structure

```text
ScholarSync/
│
├── config/
│   └── database.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── roleMiddleware.js
│   ├── validateStudent.js
│   └── validatePatch.js
│
├── models/
│   ├── students.js
│   └── user.js
│
├── routes/
│   ├── authroutes.js
│   └── studentRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Himanshu161106/ScholarSync.git
```

### 2. Navigate to the project directory

```bash
cd ScholarSync
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the following:

```env
PORT=3001
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with a strong, randomly generated secret.

Make sure MongoDB is installed and running locally.

### 5. Start the server

```bash
node server.js
```

Expected output:

```text
MongoDB connected successfully
Server running on port 3001
```

## 🔗 API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |

### Student Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update complete student details |
| PATCH | `/api/students/:id` | Update selected student details |
| DELETE | `/api/students/:id` | Delete a student |

**Note:** Student routes are protected using JWT authentication and role-based authorization.

## 🔐 Authentication and Authorization

ScholarSync uses JSON Web Tokens (JWT) to secure API endpoints.

The authentication process:

1. User registers with name, email and password.
2. Password is hashed using bcrypt.
3. User logs in using registered credentials.
4. Backend verifies the password.
5. A JWT token is generated.
6. Client sends the token in the Authorization header.

Example:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

| Role | Permissions |
|---|---|
| Admin | Manage student records |
| Student | Access permitted student information |

## 🧪 API Testing

All APIs were tested using **Postman**.

Testing includes:

- User registration and duplicate registration.
- Login with valid and invalid credentials.
- JWT token generation.
- Protected routes without authentication.
- Admin and Student role authorization.
- Student CRUD operations.
- Input validation for student records.

## 🔮 Future Improvements

- Advanced student profile management.
- Improved email and input validation.
- Automated API testing.
- API documentation using Swagger.

## 👨‍💻 Author

**Himanshu Verma**

GitHub: [Himanshu161106](https://github.com/Himanshu161106)

Project: [ScholarSync](https://github.com/Himanshu161106/ScholarSync)

---

⭐ If you find this project useful, consider giving it a star!
