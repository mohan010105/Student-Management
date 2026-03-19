z#  AcademX – Smart Academic Management System

AcademX is a full-stack academic management platform designed to streamline institutional workflows through role-based access, real-time attendance tracking, event management, and intelligent approval systems.

---

##  Project Overview

AcademX provides a centralized platform for:

-  Student Management  
-  Faculty Operations  
-  Admin Control Panel  
-  Event Scheduling  
-  Attendance Tracking  
-  Notification & Approval System  

Built with modern technologies, AcademX ensures scalability, efficiency, and real-time data handling.

---

##  Problem Statement

Traditional academic systems face:

-  Manual attendance tracking  
-  No centralized approval workflow  
-  Poor role-based access control  
-  Fragmented data systems  
-  Lack of real-time notifications  

---

##  Our Solution

AcademX solves these problems by providing:

-  Role-based authentication (Student / Faculty / Admin)  
-  Real-time attendance marking system  
-  Notification system for club approvals  
-  Dynamic academic calendar  
-  CSV-based structured backend  
-  FastAPI-powered API layer  
-  Modern responsive UI with Tailwind CSS  

---

##  Tech Stack

### Frontend
-  React.js  
-  Tailwind CSS  
-  Context API  

### Backend
-  FastAPI  
-  Python  
-  CSV Dataset (Data Source)  

---

##  Key Features

###  Faculty Module
- View student records  
- Mark attendance (Present / Absent)  
- Real-time update of attendance data  

###  Admin Module
- Full CRUD on students & faculty  
- Event creation & management  
- Club approval system  
- Notification dashboard  

###  Student Module
- View attendance  
- Enroll in club activities  
- Access academic calendar  

###  Calendar System
- Dynamic event loading  
- Admin-controlled event creation  

###  Notification System
- Real-time club enrollment requests  
- Admin approval / rejection workflow  

###  Theme Support
- Dark / Light mode toggle  
- Global UI theme control  

---

##  Attendance Logic

- Uses `absences` column from dataset  
- Assumes total classes = 100
