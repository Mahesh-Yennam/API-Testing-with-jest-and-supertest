# API Testing with Jest and Supertest

A simple Node.js and Express project demonstrating API testing using **Jest** and **Supertest**.

This project was created as part of learning backend testing fundamentals and covers testing common CRUD API endpoints.

---

## Tech Stack

* Node.js
* Express.js
* Jest
* Supertest

---

## Project Structure

```text
.
├── app.js
├── server.js
├── package.json
├── tests
│   └── user.test.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the server:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## Running Tests

Execute all tests:

```bash
npm test
```

Example output:

```text
PASS tests/user.test.js
✓ GET /users
✓ GET /users/:id
✓ POST /users
✓ DELETE /users/:id
```

---

## API Endpoints

### Create User

```http
POST /users
```

Request Body:

```json
{
  "name": "Mahesh"
}
```

Response:

```json
{
  "id": 1,
  "name": "Mahesh"
}
```

---

### Get All Users

```http
GET /users
```

Response:

```json
[
  {
    "id": 1,
    "name": "Mahesh"
  }
]
```

---

### Get User By ID

```http
GET /users/:id
```

Response:

```json
{
  "id": 1,
  "name": "Mahesh"
}
```

---

### Delete User

```http
DELETE /users/:id
```

Response:

```json
{
  "message": "deleted user"
}
```

---

## Test Cases Covered

### GET /users

* Returns status code 200
* Returns an array of users

### GET /users/:id

* Returns status code 200
* Returns the requested user

### POST /users

* Returns status code 201
* Creates a new user
* Returns created user data

### DELETE /users/:id

* Returns status code 200
* Deletes the specified user
* Returns success message

### Validation Testing

* Returns 400 when required fields are missing

---

## Learning Objectives

This project demonstrates:

* Setting up Jest for Node.js applications
* Writing unit and integration tests
* Testing Express routes
* Sending HTTP requests using Supertest
* Validating response status codes
* Validating response payloads
* Testing CRUD operations
* Understanding automated API testing workflows

---

## Future Improvements

* Add MongoDB integration
* Add Mongoose models
* Use MongoDB Memory Server for isolated testing
* Add Update User endpoint
* Add test coverage reporting
* Add CI/CD pipeline using GitHub Actions

---

## Author

Mahesh

Learning Backend Testing with Jest and Supertest 🚀
