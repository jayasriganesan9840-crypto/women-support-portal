 # Women Support & Awareness Portal

## 1. Project Description

The Women Support & Awareness Portal is a full-stack web application developed using the MERN stack. It provides information about women's rights, government schemes, helplines and support organizations.

Users can browse, search and filter resources by category. Admins can log in to add, edit and delete resources.

## 2. Project Objectives

- Provide useful information about women's rights and support services.
- Display government schemes and helpline details.
- Allow users to search and filter resources.
- Provide secure admin login.
- Allow admins to manage resources.

## 3. Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- React Router DOM
- Fetch API
- Lucide React
- Vite

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS

## 4. Main Features

- Home page
- View all resources
- Search resources
- Filter resources by category
- View resource details
- Admin login
- Admin dashboard
- Add new resources
- Edit existing resources
- Delete resources
- JWT-based authentication
- Secure admin access

## 5. Resource Categories

1. Women's Rights
2. Government Schemes
3. Helplines
4. Support Organizations

## 6. Project Structure

```text
Women-Support-Awareness-Portal/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── resourceController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Admin.js
│   │   └── Resource.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── resourceRoutes.js
│   ├── scripts/
│   │   └── createAdmin.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

## 7. Installation and Setup

### Step 1: Backend Setup

Open the server folder:

```bash
cd server
npm install
```

### Step 2: Create Admin Account

```bash
npm run create-admin
```

### Step 3: Start Backend Server

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

### Step 4: Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/resources` | View all resources |
| GET | `/api/resources/:id` | View single resource |
| POST | `/api/resources` | Add resource |
| PUT | `/api/resources/:id` | Update resource |
| DELETE | `/api/resources/:id` | Delete resource |

### Filter Resources by Category

Example:

```text
GET /api/resources?category=Helplines
```

## 9. Authentication and Security

- Admin passwords are hashed using bcryptjs.
- JWT is generated after successful admin login.
- Authentication middleware verifies the JWT.
- Admin middleware checks admin access.
- Only authenticated admins can add, update and delete resources.
- Environment variables are used to protect sensitive information.

## 10. Database

MongoDB Atlas is used to store application data.

**Collections:**
- Admin
- Resources

## 11. API Testing

Postman is used to test the backend APIs.

The following operations are tested:

- Admin login
- View all resources
- View resources by category
- View a single resource
- Add a resource
- Update a resource
- Delete a resource

## 12. Future Enhancements

- Improve resource search.
- Add more support information.
- Improve accessibility.
- Deploy the application online.

## 13. Author

Developed as a MERN Stack project – Women Support & Awareness Portal.