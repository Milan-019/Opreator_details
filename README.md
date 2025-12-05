# 📱 Operator Details Service (Node.js + Express + MySQL)

A production-ready microservice that fetches, inserts, and updates mobile operator details based on the mobile number.  
This service uses **Node.js**, **Express**, **Knex.js**, and **MySQL**, built with scalable design patterns and clean validation.

---

## 🚀 Features

### 🔍 **1. Fetch Operator Details**
- Send a mobile number and get back:
  - operator_name  
  - operator_code  
  - circle_name  
  - circle_code (if present)

### ✏️ **2. Upsert Operator Details**
A single endpoint that:
- Inserts new operator details if mobile doesn't exist
- Updates operator details if mobile already exists  
This avoids multiple endpoints and simplifies backend logic.

### 💡 **3. Dynamic Field Update**
Only the fields you send get updated.  
No unwanted overwriting of existing values.

### 🔐 **4. Secure Architecture**
- `.env` file for credentials (not committed to GitHub)
- Express-validator for input sanitization
- Centralized error handling
- Clean folder structure

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Backend | Node.js, Express.js |
| Database | MySQL |
| ORM/Query Builder | Knex.js |
| Validation | express-validator |
| Response Handling | Custom utility wrapper |

---

project/
│
├── controllers/
│ └── operatorController.js
│
├── routes/
│ └── operatorRoutes.js
│
├── config/
│ ├── db.js
│ ├── tables.js
│ └── constants.js
│
├── utils/
│ ├── response.js
│ └── errorHandler.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md



---

## 🔧 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

npm install


1. Fetch Operator Details
POST /getOperatorBymobile
GET /getOperatorBymobile

Request Body / Query:

{
  "mobile_no": "9876543210"
}


Response:

{
  "error": 0,
  "msg": "Mobile data fetched successfully",
  "status": 1,
  "operatorDetails": {
    "operator_name": "AIRTEL",
    "operator_code": "AT",
    "circle_name": "ORISSA"
  }
}

2. Upsert Operator Details
POST /upsertOperatorDetails

Request Body (Dynamic Fields Allowed):

{
  "mobile_no": "9876543210",
  "operator_name": "AIRTEL",
  "operator_code": "AT",
  "circle_name": "ORISSA",
  "circle_code": 12
}


Response:

{
  "error": 0,
  "msg": "Operator details upserted successfully",
  "status": 1,
  "operatorDetails": {
    "operator_name": "AIRTEL",
    "operator_code": "AT",
    "circle_name": "ORISSA",
    "circle_code": 12
  }
}
## 📂 Project Structure

