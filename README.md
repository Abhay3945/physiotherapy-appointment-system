# 🏥 Physiotherapy Appointment System

A comprehensive full-stack web application for physiotherapy appointment booking with advanced features like real-time slot availability, payment processing, and role-based dashboards.

## 🚀 Features

### For Patients (Users)
- **Smart Booking System**: Real-time slot availability checking prevents double bookings
- **Time Validation**: Cannot book past time slots or conflicting appointments  
- **User Registration & Authentication**: Secure signup/signin with email verification
- **Physiotherapist Discovery**: Browse available physiotherapists with specializations
- **Payment Integration**: Mock payment processing with success confirmation
- **Appointment Management**: View upcoming/completed appointments and booking history
- **Rating System**: Rate physiotherapists after completed appointments
- **Responsive Design**: Optimized for desktop and mobile devices

### For Physiotherapists
- **Professional Registration**: Detailed profile setup with qualifications and specializations
- **Dashboard Management**: View daily appointments and patient information
- **Schedule Management**: Set available time slots and manage appointments
- **Patient Information**: Access to patient details and appointment history
- **Real-time Updates**: Live appointment status updates

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.1.5
- **Database**: PostgreSQL 15+
- **ORM**: Spring Data JPA with Hibernate
- **Security**: JWT Authentication
- **Build Tool**: Maven 3.8+

### Frontend
- **Framework**: React 18 with Vite
- **UI Library**: Material-UI (MUI) 5
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Date Handling**: Day.js
- **Animations**: Framer Motion

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Java**: 17 or higher
- **Node.js**: 16 or higher
- **PostgreSQL**: 12 or higher
- **Maven**: 3.6 or higher
- **Git**: Latest version

```bash
# Verify installations
java --version
node --version
psql --version
mvn --version
```

## 🚀 Quick Setup Guide

### 1. Clone the Repository
```bash
git clone <repository-url>
cd physiotherapy-appointment-system
```

### 2. Database Setup
```sql
-- Connect to PostgreSQL and create database
CREATE DATABASE physiotherapy_db;

-- Create a user (optional)
CREATE USER physio_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE physiotherapy_db TO physio_user;
```

### 3. Backend Configuration
```bash
# Navigate to backend directory
cd backend

# Update application.properties with your database credentials
# src/main/resources/application.properties
```

**Configure `application.properties`:**
```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/physiotherapy_db
spring.datasource.username=physio_user
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Server Configuration
server.port=8080

# JWT Configuration (change in production)
jwt.secret=mySecretKey
jwt.expiration=86400

# CORS Configuration
cors.allowed.origins=http://localhost:5173
```

### 4. Backend Installation & Startup
```bash
# Install dependencies and run
mvn clean install
mvn spring-boot:run

# Backend will start on http://localhost:8080
```

### 5. Frontend Setup & Startup
```bash
# Navigate to frontend directory (new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Frontend will start on http://localhost:5173
```

## 🎯 Advanced Features Implemented

### Real-time Slot Management
- **Dynamic Slot Generation**: Based on physiotherapist schedules
- **Conflict Prevention**: Checks existing appointments before booking
- **Past Time Validation**: Prevents booking slots that have already passed
- **Loading States**: Smooth UX with loading indicators

### Enhanced Security
- **Time-based Validation**: Server-side time checking
- **Input Sanitization**: Prevents invalid data submission
- **JWT Authentication**: Secure user sessions
- **CORS Protection**: Configured for production safety

### User Experience
- **Auto-refresh**: Slots update when physiotherapist/date changes
- **Error Handling**: Comprehensive error messages and validation
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Screen reader compatible

## 🏗️ Project Structure

```
physiotherapy-appointment-system/
├── backend/                      # Spring Boot backend
│   ├── src/main/java/com/physiotherapy/
│   │   ├── controller/          # REST API endpoints
│   │   ├── service/            # Business logic
│   │   ├── repository/         # Data access layer
│   │   ├── model/              # Entity classes
│   │   └── config/             # Configuration classes
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml                 # Maven dependencies
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Main page components
│   │   ├── services/           # API service layer
│   │   └── App.jsx             # Main app component
│   ├── package.json            # NPM dependencies
│   └── vite.config.js          # Vite configuration
└── README.md                   # This file
```

## 📱 Application Flow

### For Users:
1. **Register/Login** → Secure authentication
2. **Browse Physiotherapists** → View profiles and specializations
3. **Select Date & Physiotherapist** → Dynamic slot loading
4. **Choose Available Time** → Real-time availability check
5. **Process Payment** → Mock payment gateway
6. **Confirmation** → Booking success with details
7. **Dashboard** → View/manage appointments

### For Physiotherapists:
1. **Professional Registration** → Detailed profile setup
2. **Dashboard Access** → View daily schedule
3. **Manage Appointments** → Update status and notes
4. **View Ratings** → Patient feedback system

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/physio/signup` - Physiotherapist registration

### Appointments
- `GET /api/appointments/user/{id}` - Get user appointments
- `POST /api/appointments/book` - Book new appointment
- `GET /api/appointments/available-slots` - Get available time slots
- `PUT /api/appointments/{id}/status` - Update appointment status

### Physiotherapists
- `GET /api/physiotherapists` - List all physiotherapists
- `GET /api/physiotherapists/{id}` - Get physiotherapist details

## 🧪 Testing the System

### Test Scenarios:
1. **Past Time Booking**: Try booking a slot in the past → Should be blocked
2. **Slot Conflicts**: Book same slot with different users → Second booking should fail
3. **Dynamic Updates**: Change date/physiotherapist → Slots should refresh automatically
4. **Payment Flow**: Complete booking process → Should process payment and confirm
5. **Dashboard Updates**: Book appointment → Should appear in user dashboard

### Sample Test Data:
```sql
-- Test users (password: password123)
Email: john@email.com, jane@email.com, robert@email.com

-- Test physiotherapists (password: password123)  
Email: sarah@clinic.com, michael@physio.com, priya@wellness.com
```

## 🔧 Troubleshooting

### Common Issues:

**Backend won't start:**
- Check PostgreSQL is running: `pg_ctl status`
- Verify database exists: `psql -l | grep physiotherapy_db`
- Check Java version: `java --version` (needs 17+)

**Frontend build errors:**
- Clear node modules: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (needs 16+)
- Restart dev server: `npm run dev`

**Database connection issues:**
- Verify credentials in `application.properties`
- Check PostgreSQL is accepting connections
- Ensure database user has proper permissions

**CORS errors:**
- Verify `cors.allowed.origins` in backend config
- Check frontend is running on correct port (5173)

## 🚀 Deployment

### Production Deployment:
1. **Backend**: Package with `mvn clean package` and deploy JAR
2. **Frontend**: Build with `npm run build` and serve static files
3. **Database**: Use production PostgreSQL instance
4. **Environment Variables**: Configure for production settings

### Environment Variables:
```env
# Backend
DATABASE_URL=postgresql://user:pass@host:port/db
JWT_SECRET=your-production-secret
CORS_ORIGINS=https://your-frontend-domain.com

# Frontend  
VITE_API_BASE_URL=https://your-backend-domain.com/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m "Add feature"`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Developer**: [Your Name]
- **Project**: Physiotherapy Appointment System
- **Contact**: [Your Email]

## 🎉 Acknowledgments

- Material-UI for the beautiful component library
- Spring Boot team for the excellent framework
- React team for the powerful frontend library
- PostgreSQL community for the reliable database

---

**🎯 Ready to revolutionize physiotherapy appointment booking!** 

For support or questions, please open an issue in the repository.