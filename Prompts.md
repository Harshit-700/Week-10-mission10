# Sprint 10 – Generated Prompts Documentation

This document contains the complete collection of structured prompts used during the development of the Sprint 10 MongoDB Atlas + Mongoose REST API Server.

---

## 1. Express Server Initialization

Create a backend REST API server using Node.js and Express.js.

The application should initialize successfully, load environment variables using dotenv, connect to MongoDB Atlas during startup, and display clean terminal messages confirming both database connection and server status.

The server should listen on Port 3000 by default and follow a scalable backend architecture.

---

## 2. MongoDB Atlas Database Integration

Configure MongoDB Atlas as the cloud database solution for the backend project.

The application should:

* Use MongoDB Atlas connection strings from environment variables
* Establish database connection using Mongoose
* Handle successful and failed database connections properly
* Exit the process if database connection fails

The connection logic should be isolated inside a reusable database configuration file.

---

## 3. Mongoose Schema Architecture

Create a Mongoose schema and model for managing blog posts.

Each blog post should contain:

* Title
* Content
* Created timestamp

The schema should include:

* Required field validation
* String trimming
* Maximum character limits
* Automatic timestamp generation
* Clean document formatting without version keys

---

## 4. RESTful API Route Structure

Design a complete REST API architecture using Express Router.

The backend should support the following endpoints:

* GET `/`
* GET `/posts`
* POST `/posts`
* DELETE `/posts/:id`

Each route should return structured JSON responses with appropriate HTTP status codes.

---

## 5. Create Blog Post API

Build a POST API endpoint for creating blog posts dynamically.

The server should:

* Extract request data from `req.body`
* Validate incoming fields using Mongoose
* Store blog posts inside MongoDB Atlas
* Return success responses with created documents
* Handle validation errors properly

The API response should contain structured JSON data suitable for frontend integration.

---

## 6. Fetch All Blog Posts API

Create a GET API endpoint that retrieves all blog posts from MongoDB Atlas.

The server should:

* Fetch all documents using Mongoose queries
* Sort blog posts by newest first
* Return total document count
* Send structured JSON responses

Use optimized query handling with `.lean()` for improved performance.

---

## 7. Delete Blog Post API

Implement a DELETE API endpoint for removing blog posts using dynamic route parameters.

The route should:

* Locate blog posts using MongoDB document IDs
* Remove posts permanently from the database
* Return proper success messages after deletion
* Handle missing IDs with appropriate error responses

---

## 8. Validation and Error Handling System

Implement centralized validation and backend error handling throughout the application.

The server should:

* Handle invalid MongoDB requests
* Prevent empty blog submissions
* Catch Mongoose validation errors
* Return proper HTTP status codes
* Send structured JSON error responses
* Include a custom 404 middleware
* Include a global error handler

---

## 9. Express Middleware Configuration

Configure Express middleware for handling JSON request bodies and API communication.

The application should:

* Use `express.json()` middleware
* Parse incoming JSON payloads correctly
* Support RESTful API request handling
* Ensure scalable middleware architecture

---

## 10. Environment Variable Management

Implement environment variable support using dotenv.

The backend should:

* Store sensitive credentials inside `.env`
* Load MongoDB connection strings securely
* Configure server ports dynamically
* Include a reusable `.env.example` template file

---

## 11. Postman API Testing Collection

Create a complete Postman collection for API testing.

The collection should:

* Test health check endpoints
* Test POST requests
* Test GET requests


---