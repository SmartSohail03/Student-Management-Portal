# Student Management Portal — Backend

This directory contains the Spring Boot REST API for the Student Management Portal. It provides endpoints to create, retrieve, update, and delete student records stored in MySQL.

## Technology Stack

- Java 17
- Spring Boot 4.0.0
- Spring Web MVC
- Spring Data JPA
- Hibernate
- MySQL Connector/J
- Maven Wrapper

## Project Structure

```text
react_axios_demo/
├── .mvn/
│   └── wrapper/
├── src/
│   ├── main/
│   │   ├── java/react_axios_demo/
│   │   │   ├── ReactAxiosDemoApplication.java
│   │   │   ├── controller/
│   │   │   │   └── StudentController.java
│   │   │   ├── entity/
│   │   │   │   └── Student.java
│   │   │   ├── repository/
│   │   │   │   └── StudentRepository.java
│   │   │   └── service/
│   │   │       └── StudentService.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
└── pom.xml
```

## Responsibilities of the Main Layers

| Layer | Responsibility |
|---|---|
| Controller | Exposes HTTP endpoints and handles incoming requests |
| Service | Contains student-management operations |
| Repository | Uses Spring Data JPA to access the database |
| Entity | Maps the `Student` Java class to the `student` database table |

## Prerequisites

- Java JDK 17
- MySQL 8.x (or compatible)
- The MySQL server must be running

The project includes Maven Wrapper scripts (`mvnw` and `mvnw.cmd`), so you can run Maven commands without installing Maven separately.

## Database Configuration

The application connects to the `react_axios_demo` database.

The configuration in `src/main/resources/application.properties` uses these environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `DB_URL` | JDBC connection URL | `jdbc:mysql://localhost:3306/react_axios_demo` |
| `DB_USERNAME` | MySQL username | No default; provide it |
| `DB_PASSWORD` | MySQL password | No default; provide it |

### Create the Database

From the repository root, execute:

1. `database/student_schema.sql` — creates the database and `student` table.
2. `database/sample-data.sql` — optionally inserts mock student records.

You can execute these scripts through MySQL Workbench or the MySQL command-line client.

### Set Environment Variables in PowerShell

Run these commands in the same PowerShell window that you will use to start the backend. Replace the example password with your own local MySQL password:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/react_axios_demo"
$env:DB_USERNAME = "your_mysql_username"
$env:DB_PASSWORD = "your_mysql_password"
```

Do not put real database passwords in source files or commit them to Git.

## Run the Application

From this backend directory, run:

```powershell
.\mvnw.cmd spring-boot:run
```

The application uses Spring Boot's default port:

```text
http://localhost:8080
```

To run the tests:

```powershell
.\mvnw.cmd test
```

To build the application:

```powershell
.\mvnw.cmd clean package
```

## REST API

Base URL:

```text
http://localhost:8080/react_axios_demo/api
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/student` | Get all student records |
| POST | `/student` | Create a student record |
| GET | `/students/{sid}` | Get a student by ID |
| PATCH | `/student/{id}` | Update a student record |
| DELETE | `/student/{id}` | Delete a student record |

### Student JSON Structure

```json
{
  "sid": 1,
  "sname": "Aarav Sharma",
  "sfee": 40000,
  "scourse": "Java Full Stack",
  "saddress": "Hyderabad"
}
```

For a create request, the database generates `sid`; send the other fields:

```json
{
  "sname": "Aarav Sharma",
  "sfee": 40000,
  "scourse": "Java Full Stack",
  "saddress": "Hyderabad"
}
```

### Example Requests

Retrieve all students:

```http
GET http://localhost:8080/react_axios_demo/api/student
```

Create a student:

```http
POST http://localhost:8080/react_axios_demo/api/student
Content-Type: application/json
```

Update a student:

```http
PATCH http://localhost:8080/react_axios_demo/api/student/1
Content-Type: application/json
```

Delete a student:

```http
DELETE http://localhost:8080/react_axios_demo/api/student/1
```

## Important Configuration Notes

- `spring.jpa.hibernate.ddl-auto=update` allows Hibernate to update the schema. For production systems, use a deliberate database migration strategy.
- SQL logging is enabled in the current configuration.
- The controller currently permits cross-origin requests broadly for development. Restrict CORS to the actual frontend origin before production deployment.
- This project currently provides basic CRUD endpoints; authentication, authorization, and production-grade validation are not documented as implemented features.

## Related Documentation

- [Main project README](../../README.md)
- [Frontend README](../../frontend/stdmgmt/README.md)
