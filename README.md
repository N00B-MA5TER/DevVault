# DevVault

DevVault is a full-stack portfolio and resume builder web application. It allows users to create, edit, and showcase their professional profiles, projects, skills, and resumes. The app features a modern React frontend and a Node.js/Express backend.

## Features

- User authentication and profile management
- Resume builder with PDF export
- Add education, experience, certifications, and skills
- Project and portfolio showcase
- Responsive and modern UI

## Tech Stack

- **Frontend:** React, Bootstrap
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Other:** Axios, react-to-print

## Getting Started

### Prerequisites

- Node.js & npm installed
- (Optional) PostgreSQL or your chosen database

### Installation

1. **Clone the repository:**
   ```
   git clone <your-repo-url>
   cd DevVault
   ```

2. **Install backend dependencies:**
   ```
   cd DevVault(Backend)
   npm install
   ```

3. **Install frontend dependencies:**
   ```
   cd ../reactfrontend
   npm install
   ```

### Running the App

1. **Start the backend server:**
   ```
   cd DevVault(Backend)
   npm start
   ```

2. **Start the frontend development server:**
   ```
   cd ../reactfrontend
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
DevVault/
├── DevVault(Backend)/      # Node.js backend
├── reactfrontend/          # React frontend
└── README.md
```

## Environment Variables

- Create a `.env` file in both `DevVault(Backend)` and `reactfrontend` folders.
- Add your secrets and configuration (API keys, DB connection strings, etc.).

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
