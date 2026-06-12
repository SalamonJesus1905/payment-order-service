# Payment Order Service

A backend service built with Node.js, Express, Prisma, PostgreSQL, Redis, and BullMQ to demonstrate order management, inventory control, transactional processing, and asynchronous payment handling.

## Prerequisites

* Node.js 22+
* Docker & Docker Compose
* PostgreSQL (for local setup)
* Redis (for local setup)

---

## Running with Docker (Recommended)

### 1. Build and Start Services

```bash
docker compose up --build -d
```

### 2. Verify Running Containers

```bash
docker ps
```

Expected containers:

* payment_api
* order_postgres
* order_redis

### 3. Run Database Migrations

```bash
docker exec -it payment_api sh
```

```bash
npm run prisma:migrate
```

### 4. Access the API

```text
http://localhost:5001
```

---

## Running Locally (Without Docker)

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate Prisma Client

```bash
npm run prisma:generate
```

### 3. Run Database Migrations

```bash
npm run prisma:migrate
```

### 4. Open Prisma Studio (Optional)

```bash
npm run prisma:studio
```

### 5. Start the Application

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

---

## Available Scripts

| Command                 | Description                          |
| ----------------------- | ------------------------------------ |
| npm run dev             | Start application with Nodemon       |
| npm start               | Start application in production mode |
| npm run prisma:generate | Generate Prisma Client               |
| npm run prisma:migrate  | Apply database migrations            |
| npm run prisma:studio   | Open Prisma Studio                   |
| npm run prisma:init     | Initialize Prisma                    |

---

## Docker Utility Commands

### View API Logs

```bash
docker logs -f payment_api
```

### View PostgreSQL Logs

```bash
docker logs -f order_postgres
```

### View Redis Logs

```bash
docker logs -f order_redis
```

### Stop Services

```bash
docker compose down
```

### Remove Services and Volumes

```bash
docker compose down -v
```

---

## Technology Stack

* Node.js
* Express.js
* Prisma ORM
* PostgreSQL
* Redis
* BullMQ
* Docker
* Zod Validation

---

## Key Features

* Product Management
* Order Creation
* Inventory Stock Validation
* Database Transactions
* Asynchronous Payment Processing
* Redis-backed Job Queue
* Payment Retry Mechanism
* Structured Error Handling
* Dockerized Deployment
* Prisma ORM Integration




## ----------------------------------ENVIRONMENT VARIABLES-----------------------------------------
 PORT=10000
 DATABASE_URL="postgresql://postgres:root@localhost:5432/orders_db"

 REDIS_HOST=localhost
 REDIS_PORT=6379



# NOTE 

#### IF ARE YOU TRYING TO UP DOCKER SERVICES USE BELOW ENV INSTEAD OF ABOVE
 DATABASE_URL="postgresql://postgres:root@postgres:5432/orders_db"
 REDIS_HOST=redis
