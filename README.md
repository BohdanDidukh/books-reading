# Online Reading System — Variant 5

## Overview
This project is an **Online Reading System** implemented as a **microservices-based architecture**.  
The system was developed step-by-step according to laboratory works:

- **Laboratory Work №1** — User microservice  
- **Laboratory Work №2** — Business microservice + RabbitMQ messaging  
- **Laboratory Work №3** — API Gateway  
- **Web UI** — Next.js frontend (Variant 5)

All parts are integrated into **one Docker-based project**.

---

## Architecture

### Microservices
- **User Service**
  - User registration
  - Login
  - Update personal data
  - Delete account
- **Business Service**
  - Book management
  - Search books by parameters
  - Store user-owned books
  - Soft-delete books when user is deleted
- **API Gateway**
  - Single entry point for frontend
  - Proxy requests to services
  - RabbitMQ integration
- **RabbitMQ**
  - Asynchronous communication between services
- **MongoDB**
  - Database service (can be replaced by in-memory models for labs)
- **Web UI (Next.js)**
  - Registration
  - Login
  - Profile page
  - Book management

---

## Technology Stack

- **Backend:** Node.js, Express
- **Frontend:** Next.js (React)
- **Database:** MongoDB
- **Message Broker:** RabbitMQ
- **API Gateway:** Express + http-proxy-middleware
- **Containerization:** Docker, Docker Compose

---

## Project Structure

```
online-reading-system/
│
├── api-gateway/
│   ├── Dockerfile
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── user-service/
│   ├── Dockerfile
│   ├── server.js
│   ├── src/
│   └── package.json
│
├── business-service/
│   ├── Dockerfile
│   ├── server.js
│   ├── src/
│   └── package.json
│
├── web-ui/
│   ├── app/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## Environment Variables

### API Gateway (.env)
```
APPLICATION_URL=http://localhost:3000
API_PORT=8800
NODE_LOCAL_PORT=8080

USER_SERVICE_API_URL=http://user-service:8800
BUSINESS_SERVICE_API_URL=http://business-service:8801

RABBITMQ_HOST=app-queue-message
RABBITMQ_USERNAME=guest
RABBITMQ_PASSWORD=guest
RABBITMQ_VHOST=/
```

---

## Docker Compose

Start all services with:

```
docker compose up --build
```

Stop services:

```
docker compose down
```

Exposed ports:
- **Frontend:** http://localhost:3000
- **API Gateway:** http://localhost:8080
- **RabbitMQ UI:** http://localhost:15672

---

## Web UI (Variant 5)

### Pages
- **Home** — system description, login/register buttons
- **Register** — create reader account
- **Login** — authenticate reader
- **Profile**
  - View personal data
  - Add books
  - View owned books
  - Delete account

### Authorization
- Client-side session stored in `localStorage`
- Hydration-safe rendering implemented

---

## Business Logic

- When a **user is deleted**, a message is sent via RabbitMQ
- Business service marks all user books as deleted
- Soft-delete logic ensures data integrity

---

## Default Data
Business service can be prefilled with default books during startup for demonstration purposes.

---

## How to Test

1. Open http://localhost:3000
2. Register a new user
3. Login
4. Add books
5. View profile
6. Delete account and observe book removal

---

## Conclusion

The project demonstrates:
- Microservice architecture
- Asynchronous messaging with RabbitMQ
- API Gateway pattern
- Docker-based deployment
- Modern frontend with Next.js

