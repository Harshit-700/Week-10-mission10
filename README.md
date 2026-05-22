# Sprint 10 — MongoDB Atlas + Mongoose ODM

Sprint 10 is a cloud-connected RESTful API backend built using Node.js, Express.js, MongoDB Atlas, and Mongoose ODM. The project focuses on replacing temporary in-memory storage with persistent cloud database integration while maintaining scalable API architecture and structured backend development practices.

🔗 Live Demo: https://week-10-mission10-1.onrender.com

📸 Screenshot

![img alt](https://github.com/Harshit-700/Week-10-mission10/blob/96c703e9754370389679fc7423e0c543c9f1e983/Screenshot%20(435).png)
---

## 📁 Project Structure

```txt
Sprint10-MongoDB-API/
├── config/
│   └── db.js
├── models/
│   └── Post.js
├── routes/
│   └── posts.js
├── .env.example
├── index.js
├── package.json
├── package-lock.json
├── README.md
└── Sprint10_Postman_Collection.json
```

---

## ✨ Features

**MongoDB Atlas Integration** — Persistent cloud database storage using MongoDB Atlas.

**Mongoose ODM** — Structured schema modeling and validation system.

**RESTful API Architecture** — Organized backend API routes following REST principles.

**CRUD Operations** — Supports creating, retrieving, and deleting blog posts.

**Express.js Backend** — Lightweight and scalable Node.js framework.

**Validation System** — Handles required fields and schema validation errors.

**Environment Variable Support** — Secure configuration using dotenv.

**Global Error Handling** — Includes centralized server error management.

**Dynamic Routing** — Uses Express Router for scalable API route management.

**Postman Testing Ready** — Includes a ready-to-use API testing collection.

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone <your-repository-url>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file using the provided template:

```bash
cp .env.example .env
```

Add your MongoDB Atlas connection string:

```env
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/databaseName?retryWrites=true&w=majority
```

### 4. Start Development Server

```bash
npm start
```

Expected terminal output:

```bash
✅ MongoDB Atlas connected
🚀 Server running on http://localhost:3000
```

---

## 🔗 API Endpoints

| Method | Endpoint     | Description             |
| ------ | ------------ | ----------------------- |
| GET    | `/`          | Health check endpoint   |
| POST   | `/posts`     | Create a new blog post  |
| GET    | `/posts`     | Retrieve all blog posts |
| DELETE | `/posts/:id` | Delete a blog post      |

---

## 📥 Sample Request Body

### Create Blog Post

```json
{
  "title": "MongoDB Atlas API",
  "content": "This post is stored inside MongoDB Atlas"
}
```

---

## 📤 Sample API Response

```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "_id": "6650ab1234567890abcdef12",
    "title": "MongoDB Atlas API",
    "content": "This post is stored inside MongoDB Atlas",
    "createdAt": "2026-05-22T10:00:00.000Z"
  }
}
```

---

## 🧪 API Testing

All API routes were tested using:

* Postman

The following operations were verified successfully:

| Operation          | Status  |
| ------------------ | ------- |
| MongoDB Connection | Working |
| GET Requests       | Working |
| POST Requests      | Working |
| DELETE Requests    | Working |
| Validation Errors  | Working |
| 404 Handling       | Working |

---

## 🧩 Backend Functionalities

| Functionality        | Description                       |
| -------------------- | --------------------------------- |
| Database Connection  | Connects backend to MongoDB Atlas |
| Schema Validation    | Validates incoming blog data      |
| Create Post API      | Inserts documents into MongoDB    |
| Fetch Posts API      | Retrieves all documents           |
| Delete Post API      | Removes documents using IDs       |
| Global Error Handler | Handles unexpected server errors  |
| Environment Config   | Manages secure credentials        |

---

## ⚡ Backend Highlights

| Feature               | Purpose                        |
| --------------------- | ------------------------------ |
| Express Middleware    | Parses JSON request bodies     |
| Mongoose ODM          | Simplifies MongoDB operations  |
| MongoDB Atlas         | Cloud database storage         |
| Environment Variables | Protects sensitive credentials |
| Dynamic Routing       | Handles scalable API endpoints |
| Structured JSON APIs  | Standardized API communication |

---

## 🛠️ Built With

* Node.js — JavaScript runtime
* Express.js — Backend framework
* MongoDB Atlas — Cloud database service
* Mongoose — MongoDB ODM
* JavaScript (ES6+) — Application logic
* REST API — API architecture
* Postman — API testing
* dotenv — Environment variable management

---

## 💡 Future Improvements

* Add PUT update functionality
* Implement JWT authentication
* Add user authorization system
* Add pagination and filtering
* Create frontend admin dashboard
* Add image uploads with cloud storage
* Implement deployment logging
* Add automated unit testing

---

## 🌍 Deployment

This project can be deployed on:

* Render
* Railway
* Cyclic
* Vercel (Serverless APIs)

Production-ready server configuration:

```javascript
const PORT = process.env.PORT || 3000;
```

---

## 📄 License

This project is open source and available under the MIT License.
