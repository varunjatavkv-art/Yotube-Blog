# Blogify

A server-rendered blogging application built with Node.js, Express, MongoDB and EJS. Users can sign up, read and search blog posts, and leave comments. Admins can also publish new posts with a cover image.

## Features

- Sign up, sign in and log out, using a JWT stored in a cookie
- Passwords stored as salted HMAC-SHA256 hashes
- Two roles: `USER` and `ADMIN`
- Blog listing sorted newest first, with pagination
- Case-insensitive search by title or content
- Single blog page with author details and comments
- Cover image upload for new posts (admins only)

## Tech Stack

| Layer          | Technology                                   |
| -------------- | -------------------------------------------- |
| Runtime        | Node.js (ES modules)                         |
| Server         | Express 5                                    |
| Database       | MongoDB with Mongoose 9                      |
| Views          | EJS with Bootstrap 4 (loaded from a CDN)     |
| Authentication | jsonwebtoken, cookie-parser                  |
| File uploads   | Multer (stored on local disk)                |

## Getting Started

### Prerequisites

- Node.js 20.19 or later
- A MongoDB instance, either local or hosted (for example MongoDB Atlas)

### Installation

```bash
git clone https://github.com/varunjatavkv-art/Yotube-Blog.git
cd Yotube-Blog
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://localhost:27017/blogify
PORT=8080
SECRET_KEY=replace-with-a-long-random-string
```

| Variable     | Required | Description                          |
| ------------ | -------- | ------------------------------------ |
| `MONGO_URI`  | Yes      | MongoDB connection string            |
| `SECRET_KEY` | Yes      | Secret used to sign and verify JWTs  |
| `PORT`       | No       | Server port. Defaults to `8080`      |

### Running the App

```bash
npm run dev   # development, restarts on file changes (nodemon)
npm start     # plain Node
```

Then open <http://localhost:8080> (or the port you set). You will be redirected to the sign-in page until you have an account.

### Creating an Admin

New accounts get the `USER` role. To publish posts, change an account's role to `ADMIN` directly in the database:

```js
// in mongosh, connected to your database
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "ADMIN" } });
```

Sign out and sign in again afterwards, because the role is stored in the token.

## Routes

| Method | Path                             | Access     | Description                          |
| ------ | -------------------------------- | ---------- | ------------------------------------ |
| GET    | `/`                              | Signed in  | Blog list (`?search=&page=&limit=`)  |
| GET    | `/signup`                        | Public     | Sign-up page                         |
| GET    | `/signin`                        | Public     | Sign-in page                         |
| POST   | `/api/user/signup`               | Public     | Create an account                    |
| POST   | `/api/user/signin`               | Public     | Sign in and set the `token` cookie   |
| GET    | `/api/user/logout`               | Public     | Clear the cookie                     |
| GET    | `/blog/:id`                      | Signed in  | View a post and its comments         |
| GET    | `/add-blog`                      | Admin      | New post form                        |
| POST   | `/api/blog/post`                 | Admin      | Create a post (`multipart/form-data`) |
| POST   | `/api/blog/comment/post/:blogId` | Signed in  | Add a comment                        |

## Project Structure

```
.
├── index.js            # App entry point
├── controllers/        # Request handlers
├── routes/             # Route definitions
├── models/             # Mongoose schemas: User, Blog, Comment
├── middlewares/        # Auth cookie check and upload config
├── services/           # JWT helpers and role authorization
├── db/                 # MongoDB connection
├── views/              # EJS pages and partials
└── public/
    ├── images/         # Static images
    └── uploads/        # Uploaded cover images
```

## License

ISC
