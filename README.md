# 🍔 Food Order App — React Ordering System (Frontend + Dummy Backend)

Food Order App is a responsive web application that simulates a real-world food ordering experience. The project focuses on modern React patterns, state management, and handling HTTP requests with a connected backend.

## 🚀 Features
- Fetch and display meals from a backend  
- Add and remove items from the cart  
- Global state management using Context API + `useReducer`  
- Modal cart interface using React Portals (`createPortal`)  
- Checkout form with customer data submission  
- Send orders to backend and store them in a JSON file  
- Clean and responsive UI  

## 🛠️ Technologies Used
- React  
- JavaScript (ES6+)  
- CSS (Custom styling)  
- React Hooks (`useEffect`, `useReducer`)  
- Context API  
- Custom HTTP Hook  
- React Portals  

All functionality is built using modern React practices, focusing on reusable logic, clean architecture, and efficient state management.

## 📱 Responsive Design
The application is optimized for:
- Desktop  
- Tablet  
- Mobile  

## 🎯 Project Goals
This project was built to:
- Practice advanced React concepts and hooks  
- Implement global state management without external libraries  
- Avoid prop drilling using Context API  
- Build reusable custom hooks for HTTP requests  
- Handle real-world data fetching and form submission  
- Create clean and maintainable component structure  

## ⚙️ How It Works
- Meals are fetched from a backend API and displayed to the user  
- Users can add items to the cart and manage quantities  
- The cart is displayed in a modal using React Portals  
- On checkout, user data is collected and sent to the backend  
- Orders are stored in a local JSON file (dummy backend)  

## ⚠️ Disclaimer
This is a demo project created for learning and portfolio purposes only.  
No real payments or production backend are used.

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Jonhson031/React-Food-Order-App.git
   ```

2. **Navigate into the project folder**

   ```bash
   cd React-Food-Order-App
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Start the frontend development server**

   ```bash
   npm run dev
   ```

5. **In a new terminal, start the backend server**

   ```bash
   cd backend
   node app.js
   ```
   
> ⚠️ Make sure both the frontend and backend servers are running simultaneously.
