# 📚 Smart Mentor: Student-Teacher Appointment Booking System

A secure, multi-user, and real-time **Appointment Booking Platform** designed to streamline scheduling between students and teachers, enhancing mentorship quality with integrated **Mood Tracking** and robust **Admin Oversight**.

This project showcases **full-stack development skills**, **complex role-based authentication**, and **real-time data management** using Firebase.

---

## ✨ Key Features

- 🧑‍🏫 **Role-Based Authentication:** Separate, secure dashboards for Student, Teacher, and Admin users.  
- 🔒 **Enhanced Security:** Implements Firebase Authentication with support for Email/Password and Google Sign-in (OAuth).  
- 📅 **Teacher Availability:** Teachers can easily define and manage their custom availability time slots.  
- 🎯 **Appointment Management:** Teachers receive booking requests and can Approve or Reject them instantly in real-time.  
- 🧠 **Unique Mood Tracker:** Students can log their current mood (e.g., *Stressed, Confident*) before booking, providing teachers with vital context for the session.  
- 📊 **Admin Oversight:** Provides crucial metrics like Total Bookings and calculation of the Most Active Teacher in the system.  
- 🚀 **Real-time Data:** All status changes (Pending → Approved) are reflected immediately using Firestore's real-time capabilities.  

---

## 🛠️ Tech Stack

| **Component** | **Technology** | **Rationale** |
|----------------|----------------|----------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6 Modules) | Clean structure and custom logic without heavy framework dependencies. |
| **Backend/DB** | Firebase Firestore | Real-time NoSQL database for synchronizing slots, bookings, and user roles. |
| **Authentication** | Firebase Authentication | Secure user sign-up/login, including Google OAuth. |
| **Hosting** | Firebase Hosting | Fast, reliable deployment of the Single Page Application (SPA). |

---

## 🚀 Live Demo

👉 **[Explore the Smart Mentor Live App](https://smart-mentor-project.web.app)  

> **Note:** Since the database is empty, please **Register a user first** (as *Admin* or *Teacher*) to begin using the system.

---

## 📸 Screenshots

### 🏠 Home Page

![Home](assets/screenshots/home.png)

### 🔐 Login

![Login](assets/screenshots/login.png)

### 🎓 Student Dashboard

![Student Dashboard](assets/screenshots/studentDashboard.png)

### 👨‍🏫 Teacher Dashboard

![Teacher Dashboard](assets/screenshots/teacherDashboard.png)

### 👨‍💼 Admin Dashboard

![Admin Dashboard](assets/screenshots/adminDashboard.png)

### 📅 Appointment Booking

![Booking](assets/screenshots/booking.png)

---

## 🌐 Setup and Installation

### A. Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sana9058/Smart-Mentor-Project.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd Smart-Mentor-Project
   ```

3. **Configure Firebase:**
    Create a project in **[Firebase Console](https://console.firebase.google.com/)**
    Enable **Email/Password** and **Google Sign-in** under **Authentication**
    Create a file named **`firebase-config.js`** inside your project directory and paste your Firebase configuration details:

   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT_ID.appspot.com",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
   };

   firebase.initializeApp(firebaseConfig);
   ```

4. **💻 Run Locally:**
    Open the `index.html` file directly in your browser.


5. **Firebase Hosting (Optional):**  
    * Install Firebase CLI:  
      ```bash
      npm install -g firebase-tools
      ```  
    * Login to Firebase:  
      ```bash
      firebase login
      ```  
    * Initialize Firebase project:  
      ```bash
      firebase init
      ```  
    * Deploy your portfolio:  
      ```bash
      firebase deploy
      ```  
---

## 🔮 Future Improvements

- 📧 **Automated Notifications:** Integrate email reminders for students and teachers regarding upcoming sessions.  
- 📊 **Student Analytics:** Implement Chart.js for visualizing student mood trends over time.  
- 📝 **Slot Overlap Check:** Add validation logic to prevent teachers from creating overlapping availability slots.  
- 🗓️ **Calendar View:** Display availability slots in a calendar interface instead of a simple list.

---


## 🤝 Connect with Me  

* **GitHub:** [Visit my GitHub Profile](https://github.com/Sana9058)  
* **LinkedIn:** [Connect on LinkedIn](https://www.linkedin.com/in/aijazsana/)  

---

> ✨ This project represents my strong foundation in Full Stack Web Development — successfully combining frontend interaction with a robust cloud backend to solve a     practical problem in educational scheduling.


