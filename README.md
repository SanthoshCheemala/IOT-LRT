# 📚 IoT-LRT: Library Resource Tracking System

IoT-LRT is an innovative **Library Resource Tracking Management System** designed to streamline the process of managing library resources, such as books, journals, and other assets. Using cutting-edge IoT technologies and RFID readers, the system tracks resources in real-time, providing students, staff, and administrators with accurate and up-to-date information about the availability and location of items in the library.

![Library Resource Tracking](https://img.shields.io/badge/Library-Resource%20Tracking-blue)
![IoT Project](https://img.shields.io/badge/IoT-RFID%20Integration-brightgreen)
![License](https://img.shields.io/badge/License-ISC-yellow)

## 🚀 Features

- **RFID-based Resource Tracking**: Track books and resources using RFID technology
- **Automated Borrowing System**: Simplify check-out and return processes with RFID scanning
- **User Authentication**: Secure user registration and login using JWT-based authentication
- **Book Management**: Comprehensive book catalog with metadata, availability status, and location tracking
- **Borrowing History**: Track borrowed books, due dates, and return status
- **Automated Notifications**: Email reminders for due dates and overdue books
- **Fine Management**: Automatic calculation of fines for overdue books
- **Dashboard Analytics**: View borrowing trends, popular books, and resource utilization
- **Wishlist**: Allow users to create and manage wishlists for future borrowing
- **Swagger API Documentation**: Well-documented API with easy-to-use Swagger UI

## 💻 Tech Stack

### Frontend
- **Framework**: Next.js 14 with TypeScript
- **UI Components**: ShadCN UI Library
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **API Client**: Axios
- **Authentication**: JWT with secure cookies (nookies)

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) + Crypto module
- **API Documentation**: Swagger + Swagger UI Express
- **Email Service**: Nodemailer
- **Scheduling**: Node-cron for automated tasks

### IoT Components
- **RFID Reader Integration**: Serial port communication for RFID readers
- **Data Processing**: Real-time RFID tag processing and linking
- **Hardware Communication**: Serial Port library for device communication

## 📊 System Architecture

### RFID Integration
The system uses RFID readers connected via Serial Port to identify and track books. Each book is assigned a unique RFID tag that can be read when checking out or returning books.

### User Roles
- **Students**: Can borrow books, view history, and manage wishlists
- **Faculty**: Extended borrowing privileges
- **Staff**: Library management capabilities
- **Admin**: Full system access and configuration

### Borrowing Process
1. User authenticates in the system
2. Book RFID tag is scanned
3. System registers the book as borrowed
4. Due date is set automatically (14 days by default)
5. Email notification is sent with borrowing details

### Return Process
1. Book RFID tag is scanned
2. System registers the book as returned
3. Fines are calculated if overdue ($1/day)
4. Book availability is updated in the system

## 🛠️ Installation and Setup

### Prerequisites
- Node.js (v18+)
- MongoDB
- RFID Reader hardware (for full functionality)

### Clone the Repository
```bash
git clone https://github.com/AnshumohanAcharya/IoT-LRT.git
cd IoT-LRT
```

### Backend Setup
```bash
cd backend
npm install
```

### Frontend Setup
```bash
cd frontend
npm install
```

### Environment Variables

#### Backend (.env)
```bash
PORT=5000
MONGO_URI=mongodb+srv://yoururl.mongodb.net/?retryWrites=true&w=majority&appName=DB
JWT_SECRET=your_jwt_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
PORT_PATH=/dev/ttyACM0  # Path to RFID reader device
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Run the Project

#### Development Mode
Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

#### Production Build
Backend:
```bash
cd backend
npm run build
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm start
```

### API Documentation
Once the backend is running, access the Swagger documentation at:
```
http://localhost:5000/docs
```

## 🔐 Security

- JWT-based authentication with token expiration
- Password hashing using SHA-256
- Protected API routes with middleware validation
- Input validation using Zod schema validation

## 📱 Key Features in Detail

### Book Management
- Complete book metadata including ISBN, author, publisher, and genre
- Book availability tracking and status updates
- Image URLs for book covers
- Rating and review system

### Borrowing System
- 14-day standard borrowing period
- Up to 2 extensions per borrowing
- Automated overdue detection and notifications
- Fine calculation for late returns

### RFID Integration
- Real-time tag reading with timeout handling
- Unique tag ID generation using SHA-256 hashing
- Serial port communication with error handling
- Support for multiple RFID reader configurations

## 👥 Group Members
- **Anshumohan Acharya**: [GitHub](https://github.com/AnshumohanAcharya)
- **Shravasti Ohol**: [GitHub](https://github.com/shravasti08)
- **Santhosh Cheemala**: [GitHub](https://github.com/SanthoshCheemala)
- **Syed Imtiaz**: [GitHub](https://github.com/iamimtiazsoofi7)
- **Dania**: [GitHub](https://github.com/7-danny-7)

## 📄 License
This project is licensed under the ISC License.

## 🌟 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.
