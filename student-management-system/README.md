# Student Management System

A full-stack Java-based Student Management System built using Spring Boot, MySQL, and REST APIs. This project allows users to perform CRUD operations on student records with a modern web interface.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete student records
- **RESTful API**: Clean REST API endpoints for student management
- **User Authentication**: Basic authentication with Spring Security
- **Responsive UI**: Modern and responsive frontend interface
- **Search Functionality**: Search students by name or email
- **Data Validation**: Input validation and error handling
- **MySQL Database**: Persistent storage with MySQL
- **H2 Database Support**: In-memory database for testing

## Technology Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- Spring Security
- MySQL Connector
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Thymeleaf (for template rendering)

## Project Structure

```
student-management-system/
├── src/
│   ├── main/
│   │   ├── java/com/studentmanagement/
│   │   │   ├── config/          # Security configuration
│   │   │   ├── controller/      # REST controllers
│   │   │   ├── model/           # Entity classes
│   │   │   ├── repository/      # Data access layer
│   │   │   └── service/         # Business logic
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/         # Stylesheets
│   │       │   └── js/          # JavaScript files
│   │       └── templates/       # HTML templates
│   └── test/                    # Test classes
├── pom.xml                      # Maven configuration
└── README.md
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ (or use H2 for testing)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd student-management-system
```

### 2. Configure Database

Create a MySQL database:

```sql
CREATE DATABASE student_management_db;
```

Update database credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## Using H2 Database (For Testing)

To use H2 in-memory database instead of MySQL, uncomment the H2 configuration in `application.properties`:

```properties
# Comment out MySQL configuration
# spring.datasource.url=jdbc:mysql://...

# Uncomment H2 configuration
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

Access H2 Console at: `http://localhost:8080/h2-console`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| GET | `/api/students/search?query=name` | Search students |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

## Default Credentials

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| user | user123 | USER |

## Sample API Request

### Create Student

```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -u admin:admin123 \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "age": 25,
    "course": "Computer Science"
  }'
```

### Get All Students

```bash
curl -X GET http://localhost:8080/api/students \
  -u admin:admin123
```

## Features Overview

### Student Management
- Add new students with personal information
- View all students in a table format
- Edit existing student details
- Delete students with confirmation
- Search students by name or email

### Security
- Login/Logout functionality
- Session-based authentication
- Protected API endpoints
- Role-based access control

### User Interface
- Responsive design for all devices
- Modern gradient theme
- Modal dialogs for editing
- Real-time search
- Success/Error notifications

## Troubleshooting

### Database Connection Issues
- Ensure MySQL server is running
- Verify database credentials in `application.properties`
- Check if database exists

### Port Already in Use
Change the server port in `application.properties`:
```properties
server.port=8081
```

### Build Errors
- Ensure Java 17 is installed: `java -version`
- Clear Maven cache: `mvn clean`
- Rebuild: `mvn clean install`

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Contact

For questions or support, please open an issue in the repository.
