## Membership Backend

Backend API สำหรับระบบสมัครสมาชิก

---

## Features

* register API
* login API
* profile API

---

## Tech Stack

* Node.js (Express)
* PostgreSQL

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/EyeSoDev/membership-backend.git
cd membership-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setting .env

```env
PORT=3000

JWT_SECRET=your_jwt_secret_key

PGUSER=dbuser
PGPASSWORD=secretpassword
PGHOST=localhost
PGPORT=5432
PGDATABASE=mydb
```

### 4. Run the dev server

```bash
node app.js
```

---

## Project Structure

```
membership-backend/
├── db/
│   ├── member/
│   │   ├── get_member.js
│   │   ├── insert_member.js
│   ├── index.js
├── routes/
│   ├── index.js
│   ├── member.js
│   ├── components/
├── .env
├── .gitignore
├── app.js
├── package.json
```

---

## API Endpoints

* POST /members/register
* POST /members/login
* GET /members/profile

---

## License

MIT

---
