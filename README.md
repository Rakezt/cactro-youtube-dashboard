# YouTube Dashboard

## 📌 Overview

The **YouTube Dashboard** is a full-stack application that integrates with the **YouTube Data API v3** to fetch and display video details. It is built with a modern web development stack including:

* **Frontend**: Next.js + Material UI
* **Backend**: Node.js + Express
* **Database**: MongoDB
* **Authentication**: OAuth 2.0 (Google API)
* **Communication**: REST API (optionally extendable with WebSocket for live updates)

This project demonstrates how to securely authenticate with YouTube, fetch video metadata, and display it in a professional dashboard UI.

---

## 🚀 Features

* Authenticate with Google OAuth 2.0
* Fetch YouTube video details (title, description, statistics)
* Store video details in MongoDB
* Display video details in a clean Next.js + Material UI dashboard

---

## ⚙️ Tech Stack

* **Next.js** (frontend framework)
* **Material UI (MUI)** (UI components & styling)
* **Node.js** (JavaScript runtime)
* **Express** (backend framework)
* **MongoDB** (database)
* **Mongoose** (ODM for MongoDB)
* **Google APIs (OAuth + YouTube Data API v3)**

---

## 📂 Database Schema

We use MongoDB with a simple schema to store video details:

```js
const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  videoId: { type: String, required: true, unique: true },
  title: String,
  description: String,
  channelTitle: String,
  publishedAt: Date,
  viewCount: Number,
  likeCount: Number,
  commentCount: Number,
});

module.exports = mongoose.model("Video", videoSchema);
```

---

## 🔗 API Endpoints

### **1. Google OAuth URL**

`GET /auth`

* Redirects the user to Google OAuth 2.0 consent screen.

### **2. OAuth Callback**

`GET /auth/callback`

* Handles the OAuth redirect, exchanges authorization code for access token.

### **3. Fetch Video Details**

`GET /video/:id`

* Fetches details of a YouTube video by ID.
* Example: `/video/gqPtfNgJ560`

### **4. Save Video Details**

`POST /video`

* Saves fetched video details into MongoDB.
* Body: `{ "videoId": "gqPtfNgJ560" }`

### **5. Get Saved Videos**

`GET /videos`

* Retrieves all saved videos from MongoDB.

---

## 📦 Packages to Install

### **Backend**

```bash
npm install express mongoose googleapis cors dotenv
```

### **Frontend**

```bash
npm install next react react-dom @mui/material @emotion/react @emotion/styled axios
```

### **Dev Tools**

```bash
npm install nodemon --save-dev
```

---

## ▶️ How It Works

1. User visits the app and clicks **Login with Google**.
2. Google OAuth 2.0 flow authenticates the user.
3. The backend exchanges the authorization code for an access token.
4. The frontend sends a video ID request to the backend.
5. The backend fetches video details from YouTube Data API v3.
6. Video details are stored in **MongoDB**.
7. The dashboard displays video metadata in a professional **Material UI** table/card.

---

## 📌 Example Use Case

* Fetch and store details of the video: `https://youtu.be/gqPtfNgJ560`
* Display details like:

  * Title: *Sample YouTube Video*
  * Views: *12345*
  * Likes: *456*
  * Comments: *78*
  * Channel: *Channel Name*

---

## ✅ Summary

The **YouTube Dashboard** demonstrates how to:

* Use Google OAuth 2.0 for authentication
* Access the YouTube Data API v3
* Store and manage video metadata in MongoDB
* Build a professional dashboard with Next.js + Material UI

This project serves as a **starter template** for any application that needs YouTube data integration with a clean, modern UI.
