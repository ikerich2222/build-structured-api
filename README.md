# Structured Express API

## Description

This project demonstrates a well-structured Express API using:

- Express
- Joi validation
- Middleware
- Controllers
- Routes

The project validates incoming requests before they reach the controller.

---

## Folder Structure

```
build-structured-api/
│
├── controllers/
├── middleware/
├── routes/
├── validators/
├── server.js
```

---

## Request Flow

```
Client Request
      ↓
Validation Middleware
      ↓
Controller
      ↓
Response
```

If validation fails:

```
Client Request
      ↓
Validation Middleware
      ↓
400 Bad Request
```

---

## Install

```bash
npm install
```

---

## Run

```bash
node server.js
```

---

## Test

### Valid Request

```bash
curl -X POST http://localhost:3000/items \
-H "Content-Type: application/json" \
-d '{"name":"Laptop","price":1200}'
```

### Invalid Request

```bash
curl -i -X POST http://localhost:3000/items \
-H "Content-Type: application/json" \
-d '{}'
```

---

## Technologies

- Node.js
- Express
- Joi