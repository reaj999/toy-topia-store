# 🎠 ToyTopia – A Local Kids Toy Store Platform
 
**Project Type:** React Single Page Application (SPA)  
**Deployment:** https://reaj999toytopiastore.netlify.app/
**GitHub Repository:** https://github.com/reaj999/toy-topia-store

---

## 🌈 Project Overview

**ToyTopia** is a vibrant and playful online marketplace for kids’ toys, encouraging families to discover and support local toy sellers.  
Users can browse toys, explore detailed product information, and share feedback or ratings on their favorite items.  

The platform ensures a secure and user-friendly experience with Firebase Authentication, dynamic routing, and responsive UI across all devices.

---

## 🚀 Key Features

### 🧸 General Features
- Responsive design for mobile, tablet, and desktop.
- Dynamic page titles for each route.
- Fully functional routing with Navbar and Footer visible across all pages.
- 404 “Page Not Found” route for invalid URLs.
- Hosted images via **imgbb** for toy data.
- Smooth animations using **AOS** or **Swiper.js** (choose one).

### 👤 Authentication
- Email/Password registration and login using **Firebase Authentication**.
- Google Sign-In via popup (with authorized domains for deployment).
- Password validation:
  - At least one uppercase letter
  - At least one lowercase letter
  - Minimum 6 characters
- Show/Hide password toggle feature.
- Persistent login using `onAuthStateChanged()` — user info remains after reload.
- Logout option with toast/sweet alerts for success and errors.
- Forget Password feature — sends reset link and redirects to Gmail.

### 🏠 Home Page
- **Slider Section:** 3+ toy images using DaisyUI
- **Popular Toys Section:** Displays 6+ toys dynamically from hosted JSON.
  - Each toy card shows image, toy name, rating, quantity, price, and “View More” button.
- **Extra Sections (2):** Thematic, creative sections 

### 🧾 Toy Details Page (Protected)
- Shows all details of the selected toy.
- Only accessible when logged in.
- Includes “Try Now” form (Name, Email, Submit button) — shows success message on submit.
- Page remains accessible on reload if user is logged in.

### 🔐 Protected Routes
- “Toy Details” and “My Profile” routes are private.
- Redirects unauthorized users to the login page.

### 👨‍💻 My Profile (Challenge Requirement)
- Displays user’s name, email, and photo.
- Editable fields for name and photoURL.
- Updates Firebase profile using `updateProfile()` method.
- Shows loader while user info is being fetched.

### 🔄 Extra Route (Protected)
- An additional meaningful private route (e.g., “Add Toy” or “Favorite Toys”) to demonstrate routing skills.

---

## 🧩 Tech Stack

| Category | Tools / Libraries |
|-----------|------------------|
| Frontend | React.js, React Router DOM |
| Styling | Tailwind CSS, DaisyUI |
| Animation / Slider |
| Authentication | Firebase Authentication |
| Notifications | React Toastify
| Hosting | Netlify / Vercel / Firebase Hosting |

---

## 📁 Project Structure

src/
├── assets/
├── components/
│ ├── Home/
│ │ ├── Slider.jsx
│ │ ├── PopularToys.jsx
│ │ └── ExtraSections.jsx
│ ├── Navbar.jsx
│ ├── Footer.jsx
│ ├── Login/
│ ├── Register/
│ ├── MyProfile/
│ ├── ToyDetails/
│ └── NotFound.jsx
├── routes/
│ ├── PrivateRoute.jsx
│ └── Router.jsx
├── context/
│ └── AuthProvider.jsx
├── firebase/
│ └── firebase.config.js
└── App.jsx

## 🛠️ Installation & Setup

Clone the repository

git clone https://github.com/reaj999/toy-topia-store

cd toytopia


Install dependencies

npm install


Add environment variables

Create a .env.local file.

Add your Firebase credentials (see above).

Run the development server

npm run dev


Build for production

npm run build


## 🚀 Deployment



Netlify / Vercel / Firebase Hosting

Add your live domain in Firebase Authorized Domains.

🔥 Deployment Notes

SPA routing must not break on reload.
Configure fallback to index.html (Netlify → Redirects rule: /* /index.html 200).

Add deployment domain to Firebase Auth Authorized Domains.

Test responsiveness on multiple devices.

✨ Challenges Implemented

My Profile: Update user info using updateProfile().

Password Toggle: Show/hide password with eye icon.

AOS Animation / Swiper Slider: Smooth visual transitions.

Forget Password: Functional reset workflow with redirect to Gmail.


## 🎯 Evaluation Checklist
Requirement	Implemented
Navbar & Footer across pages	✅
JSON Data (6+ Toys)	✅
Protected Routes	✅
Dynamic Titles	✅
Google & Email Login	✅
Forgot Password	✅
Responsive Design	✅
10+ Meaningful Git Commits	✅
Hosted Application	✅
README with all info	✅

## 👨‍💻 Developer

Md. Reaj Uddin Ahammed Raju
📧 reajuddinahammed@gmail.com

💼 Software Quality Analyst | Web Developer | React Enthusiast

© 2025 ToyTopia. All rights reserved.


---



