# 🏡 Airbnb Clone

A beginner-friendly Airbnb-inspired web application built using **Node.js, Express.js, EJS, and Tailwind CSS**. This project allows users to explore property listings and provides a host interface for adding and managing property details.

The application follows the **MVC (Model-View-Controller) architecture** and currently uses a local JSON file for property data storage.

> **Project Status:** An early-stage full-stack learning project. The application is deployed on Render. Property data is currently managed using JSON file storage. Database integration, authentication, and booking management are planned for future development.

🌐 **Live Demo:** https://airbnb-clone-2-g5yg.onrender.com

---

## ✨ Features

### Currently Implemented

- 🏠 **Home Page:** Displays available property listings.
- 🔍 **Browse Properties:** View property details, including name, location, price, ratings, bedrooms, and description.
- ❤️ **Favourites Page:** Provides a favourites-style property listing page.
- 📋 **My Bookings Page:** Provides a placeholder interface for future booking functionality.
- ➕ **Add Property:** Hosts can submit new property details through an EJS form.
- 💾 **JSON File Storage:** Property information is managed using `data/homes.json`.
- 🏘️ **Host Listings:** Displays properties submitted through the host interface.
- ✏️ **Property Editing:** Includes controller logic for retrieving and updating property details.
- 🎨 **Responsive UI:** Styled using Tailwind CSS.
- 🧩 **Reusable Components:** Shared EJS partials for navigation and document head.
- 🚀 **Deployment:** Hosted on Render.

### Not Yet Implemented

- User and host authentication.
- MongoDB or other database integration.
- Actual booking and reservation functionality.
- Persistent favourites management.
- Complete delete-property functionality.
- Separate user and host dashboards.
- Role-based access control.

---

## 🧰 Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and routing |
| EJS | Dynamic server-side HTML rendering |
| Tailwind CSS | Styling and responsive UI |
| HTML | Structure of web pages |
| JavaScript | Application logic |
| JSON | Property data storage |
| Node.js File System (`fs`) | Reading and writing JSON data |
| Nodemon | Automatic server restarting during development |
| Git & GitHub | Version control and source code management |
| Render | Application hosting and deployment |

---

## 📁 Project Structure

```text
airbnb/
│
├── controllers/
│   ├── errors.js
│   ├── hostController.js
│   └── storeController.js
│
├── data/
│   └── homes.json
│
├── models/
│   └── home.js
│
├── public/
│   ├── images/
│   ├── home.css
│   └── output.css
│
├── routes/
│   ├── hostRouter.js
│   └── storeRouter.js
│
├── src/
│   └── input.css
│
├── utils/
│   └── pathUtil.js
│
├── views/
│   ├── partials/
│   │   ├── head.ejs
│   │   └── nav.ejs
│   │
│   ├── host/
│   │   ├── addHome.ejs
│   │   ├── homeAdded.ejs
│   │   ├── host-home-list.ejs
│   │   └── edit-home.ejs
│   │
│   ├── store/
│   │   ├── index-list.ejs
│   │   ├── home-list.ejs
│   │   ├── favourite-list.ejs
│   │   ├── mybookings.ejs
│   │   ├── home-detail.ejs
│   │   └── reserve.ejs
│   │
│   └── 404.ejs
│
├── app.js
├── package.json
├── package-lock.json
└── nodemon.json
```

---

## ⚙️ Installation and Setup

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- Git (optional)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd airbnb
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Nodemon (If Required)

```bash
npm install --save-dev nodemon
```

### 4. Start the Application

For local development with Nodemon:

```bash
npm run dev
```

For normal production-style execution:

```bash
npm start
```

### 5. Open in Browser

```text
http://localhost:3000
```

Your Airbnb Clone application should now be running locally!

---

## 🛣️ Available Routes

| HTTP Method | Route | Description |
|---|---|---|
| GET | `/` | Displays the home page |
| GET | `/homes` | Displays available property listings |
| GET | `/favourites` | Displays the favourites-style page |
| GET | `/mybookings` | Displays the My Bookings placeholder |
| GET | `/host/add-home` | Displays the Add Property form |
| POST | `/host/add-home` | Processes and saves a new property |
| GET | `/host/host-home-list` | Displays host property listings |
| GET | `/host/edit-home/:homeId` | Retrieves a property for editing |
| POST | `/host/edit-home` | Processes property updates |

*Note: The exact edit route paths depend on the route configuration in `routes/hostRouter.js`.*

### Additional Route Handling

- Unmatched routes are handled by a 404 error controller.
- Property information is read from and written to `data/homes.json`.
- Reserve and Book buttons are not yet connected to a functional booking system.

---

## 🏗️ Project Architecture – MVC Pattern

This project follows the **Model-View-Controller (MVC)** architectural pattern.

MVC separates the application into three main components, making the code easier to organize, understand, and maintain.

### 1. Model

**Location:** `models/`

The Model handles application data and data-related operations.

- `home.js` defines the Home model.
- `fetchAll()` retrieves property information.
- `findById()` retrieves a property using its ID.
- `save()` adds or updates property information in the JSON file.

### 2. View

**Location:** `views/`

The View represents the user interface.

- EJS templates generate dynamic HTML pages.
- Shared partials reduce code duplication.
- Separate folders organize host and store pages.

### 3. Controller

**Location:** `controllers/`

The Controller handles incoming requests and coordinates between the Model and View.

- `storeController.js` handles home listings, property details, favourites, and bookings pages.
- `hostController.js` handles adding, displaying, and editing property listings.
- `errors.js` handles invalid routes.

### MVC Workflow

```text
        User Request
             |
             v
       Express Routes
             |
             v
         Controller
          /     \
         v       v
       Model    View
         |       |
         v       v
     homes.json  EJS
                 |
                 v
           HTML Response
                 |
                 v
              Browser
```

---

## 🚀 Deployment

This project is deployed using **Render**.

Live application:

https://airbnb-clone-2-g5yg.onrender.com

### Deployment Configuration

| Setting | Value |
|---|---|
| Hosting Platform | Render |
| Runtime | Node.js |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Port | `process.env.PORT` |

The application listens on the port provided by Render:

```javascript
const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}`);
});
```

### Important Storage Limitation

The application currently uses a local JSON file for storing property information.

Render's standard web service filesystem is ephemeral. Changes made to JSON files on the deployed application may not survive service restarts or redeployments.

For reliable, permanent data storage, database integration or a properly configured persistent storage solution is required.

---

## 🛣️ Future Improvements

The following features are planned for future development:

- [ ] **MongoDB Integration:** Replace JSON file storage with MongoDB.
- [ ] **User Authentication:** Implement secure registration, login, and logout.
- [ ] **Host Authentication:** Allow hosts to create and manage accounts.
- [ ] **Role-Based Access Control:** Provide different permissions for users and hosts.
- [ ] **Booking Management:** Allow users to book properties and manage reservations.
- [ ] **Complete Host Management:** Implement fully tested add, edit, and delete functionality.
- [ ] **Separate Dashboards:** Create dedicated dashboards for users and hosts.
- [ ] **Favourites Management:** Allow users to save and remove favourite properties.
- [ ] **Improved Validation:** Implement robust form validation and error handling.
- [ ] **Persistent Data Storage:** Ensure property information remains available after redeployment.

---

## 🎯 Learning Objectives

Through this project, I aim to gain practical experience in:

- Backend development using Node.js.
- Building web applications using Express.js.
- Implementing the MVC architectural pattern.
- Creating dynamic web pages using EJS.
- Handling HTTP requests and responses.
- Working with Express routing and middleware.
- Handling HTML form submissions.
- Performing file operations using Node.js.
- Understanding basic data persistence using JSON.
- Designing responsive interfaces using Tailwind CSS.
- Deploying Node.js applications using Render.
- Organizing maintainable and scalable project structures.

---

## 👨‍💻 Author

**Nilabh Madhaw Mishra**

---

⭐ If you find this project interesting, consider giving the repository a star!

**Thank you for visiting my Airbnb Clone project!**
