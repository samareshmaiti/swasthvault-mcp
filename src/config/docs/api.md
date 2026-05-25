# API Documentation

## Base URL

http://localhost:3000

---

# Authentication

## Login

POST /api/auth/login

### Request

{
  "email": "admin@test.com",
  "password": "admin123"
}

### Response

{
  "success": true,
  "token": "jwt-token"
}

---

# Chat API

## Generate AI Response

POST /api/chat

### Headers

Authorization: Bearer <token>

### Request

{
  "message": "Generate Dockerfile"
}

### Response

{
  "success": true,
  "response": "Dockerfile generated"
}

---

# Health API

GET /health

### Response

{
  "success": true,
  "service": "Agentic AI Platform"
}