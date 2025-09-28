# FlavorFind - A Manifest-Powered Food App

Welcome to FlavorFind, a complete food discovery application built with React and powered entirely by the Manifest backend.

## Features

- **User Authentication**: Secure sign-up and login for customers and restaurant owners.
- **Role-Based Views**: A tailored dashboard experience for 'customers' to browse and 'owners' to manage.
- **Restaurant Management**: Owners can create their restaurant profile, including name, description, cuisine type, and address.
- **Menu Management**: Owners can add, view, update, and delete menu items for their restaurant.
- **Restaurant Discovery**: Customers can browse a list of all available restaurants.
- **Admin Panel**: A pre-built administrative interface to manage all data (users, restaurants, etc.) is available at `/admin`.

## Tech Stack

- **Backend**: [Manifest](https://www.mnf.st) - Handles the database, API, authentication, and file storage automatically.
- **Frontend**: [React](https://reactjs.org/) with [Vite](https://vitejs.dev/) - A modern, fast, and interactive user interface.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - For rapid, utility-first UI development.
- **SDK**: [@mnfst/sdk](https://www.npmjs.com/package/@mnfst/sdk) - The official JavaScript SDK for all frontend-backend communication.

## Getting Started

### Prerequisites

- Node.js and npm (or yarn)

### Running the Application

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Start the development server**:

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

### Demo Credentials

- **Restaurant Owner**: `owner@demo.com` / `password`
- **Customer**: `customer@demo.com` / `password`
- **Admin Panel**: `admin@manifest.build` / `admin` (Access via the 'Admin Panel' button)
