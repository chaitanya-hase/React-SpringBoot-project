# Product Management System

A Full Stack Product Management System built using **React.js**, **Spring Boot**, **Spring Data JPA**, **Hibernate**, and **MySQL**. This application allows users to perform complete CRUD (Create, Read, Update, Delete) operations on products.

---

##  Features

-  Add Product
-  View All Products
-  Update Product
-  Delete Product
-  REST API Integration
-  MySQL Database
-  Responsive User Interface
-  React Hooks (useState, useEffect)
-  Axios for API Calls

---

##  Tech Stack

### Frontend
- React.js
- Axios
- Tailwind CSS
- Vite

### Backend
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API

### Database
- MySQL

---

##  Backend Setup

### Clone Repository

```bash
git clone https://github.com/chaitanya-hase/React-SpringBoot-project.git
```

### Navigate to Backend

```bash
cd backend
```

### Configure Database

Update **application.properties**

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/productdb
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### Run Spring Boot

```bash
mvn spring-boot:run
```

Server starts on

```
http://localhost:8080
```

---

##  Frontend Setup

Navigate to frontend

```bash
cd product-frontend
```

Install dependencies

```bash
npm install
```

Run React App

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

##  REST API Endpoints

### Get All Products

```
GET /api/products
```

### Get Product By ID

```
GET /api/products/{id}
```

### Add Product

```
POST /api/products
```

### Update Product

```
PUT /api/products
```

### Delete Product

```
DELETE /api/products/{id}
```

---

##  Database

Create database

```sql
CREATE DATABASE productdb;
```

Create table

```sql
CREATE TABLE products(
    id INT PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(100),
    price DOUBLE,
    quantity INT
);
```

---

##  Sample JSON

```json
{
  "id": 1,
  "name": "Laptop",
  "category": "Electronics",
  "price": 65000,
  "quantity": 5
}
```

---

##  Learning Outcomes

This project demonstrates:

- React Components
- React Hooks
- REST API Integration
- Axios
- Spring Boot
- Spring Data JPA
- Hibernate ORM
- MySQL Database
- CRUD Operations
- MVC Architecture
- Postman

---
## Support
If you like this project, please consider giving it a Star on GitHub.
