# Public Service Complaint Form

A comprehensive, single-page web application for citizens to register complaints regarding various local public service issues. The form is divided into personal and complaint details for a clear and organized user experience.

## Features

- **Two-Part Form**: Clearly separated sections for "Personal Details" and "Complaint Details".
- **Comprehensive Fields**: Captures all necessary information, from personal identification to specific complaint details.
- **File Uploads**: Allows users to upload a photo, Voter ID, and other supporting documents.
- **Responsive Design**: The user interface is built with Tailwind CSS for a seamless experience on desktops, tablets, and mobile devices.
- **Modern Tech Stack**: Built with React, TypeScript, and Vite for a robust and maintainable codebase.

## Prerequisites

To run this application locally, you will need:

- [Node.js](https://nodejs.org/) (version 18.x or newer recommended)
- [npm](https://www.npmjs.com/) (which comes bundled with Node.js)

## Getting Started

Follow these steps to run the application on your local machine.

### 1. Clone or Download the Project

Ensure all project files are in a single folder on your local computer.

### 2. Install Dependencies

1.  Open your terminal or command prompt.
2.  Navigate to the project's root directory (the folder containing `package.json`).
    ```bash
    cd path/to/your/project-folder
    ```
3.  Install the required npm packages.
    ```bash
    npm install
    ```

### 3. Run the Development Server

Once the dependencies are installed, you can start the Vite development server.

```bash
npm run dev
```

The server will start, typically on port 5173. You'll see a message in your terminal with the local address (e.g., `http://localhost:5173/`).

### 4. Access the Application

Open your web browser and navigate to the address provided by the development server. The application will be running, and it will automatically reload if you make any changes to the source code.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Bundles the application for production.
- `npm run preview`: Serves the production build locally to preview it.
- `npm run lint`: Type-checks the project files using TypeScript.

## Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── ComplaintDetailsForm.tsx
│   │   ├── FileUploadField.tsx
│   │   ├── Header.tsx
│   │   ├── InputField.tsx
│   │   ├── PersonalInfoForm.tsx
│   │   ├── SelectField.tsx
│   │   └── icons/
│   │       └── UploadIcon.tsx
│   ├── App.tsx
│   ├── constants.ts
│   ├── index.css
│   ├── index.tsx
│   └── types.ts
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
