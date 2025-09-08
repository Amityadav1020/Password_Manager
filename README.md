# Password Manager 🔐 (React Project)

A password manager built with **React** to demonstrate storing credentials in two ways:  
1. **Local Storage Mode** – passwords saved in the user’s browser only  
2. **MongoDB Mode** – passwords stored in a central MongoDB database (⚠️ for demo only, no authentication)  

This project is **not intended for deployment in production**.  
It is built purely for learning purposes.

---

## ✨ Features
- Add, view, and delete saved credentials  
- Two storage options:
  - **LocalStorage** (per browser)
  - **MongoDB** (shared, insecure without auth)  
- Responsive React-based UI  
- Simple and lightweight  

---

## 🧰 Tech Stack
- **Frontend:** React (CRA or Vite)  
- **Storage Options:**  
  - LocalStorage (default)  
  - MongoDB (via backend service)  

---

## ⚠️ Important Security Note
- **No authentication implemented in MongoDB mode.**  
- If multiple people use the MongoDB option, all passwords will be stored in the same place without isolation.  
- **Do not deploy this version**—it is for demonstration and learning only.  

---
