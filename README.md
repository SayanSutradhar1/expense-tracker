# Expense Tracker

This is an **Expense Tracker** application built with [Next.js](https://nextjs.org), [MongoDB](https://www.mongodb.com), and [Tailwind CSS](https://tailwindcss.com). It allows users to manage their expenses efficiently by adding, editing, deleting, and filtering expenses.

## Features

- **Add Expenses**: Add new expenses with details like amount, category, note, and date.
- **Edit Expenses**: Modify existing expense details.
- **Delete Expenses**: Remove expenses from the list.
- **Filter Expenses**: Filter expenses by category and month.
- **Summary View**: View total expenses and category-wise breakdown for the selected period.
- **Responsive Design**: Fully responsive UI for seamless usage across devices.

## Technologies Used

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Next.js API routes, MongoDB
- **State Management**: React hooks (`useState`, `useEffect`)
- **UI Components**: Built with Radix UI and custom Tailwind components

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database
- Environment variables:
  - `MONGODB_URI`: MongoDB connection string
  - `DB_NAME`: Name of the MongoDB database

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/expense-tracker.git
   cd expense-tracker

1. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add the following variables:

   ```bash
   MONGODB_URI=your-mongodb-connection-string
   DB_NAME=your-database-name
   ```

4. Run the development server:

    ```bash
    npm run dev
    ```

## Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.

## Project Structure
- `src/app`: Contains the main application files, including the layout and pages.
- `src/components/ui`: Reusable UI components such as buttons, tables, dialogs, etc.
- `src/lib`: Utility functions and database connection logic.
- `src/models`: Mongoose models for the application.
- `src/app/api`: API routes for handling backend logic.

## API Routes
- `POST /api/expenses`: Add a new expense.
- `PUT /api/expenses/:id`: Update an existing expense.
- `DELETE /api/expenses/:id`: Delete an expense.
- `GET /api/expenses`: Get all expenses.
- `GET /api/expenses/:id`: Get a specific expense by ID.

## Database Schema
- `expenses` schema
    - `amount`: Number
    - `category`: String
    - `note`: String
    - `date`: Date
    - `createdAt`: Date
    - `updatedAt`: Date

## Learn More
To learn more about the technologies used in this project, please refer to
- [Next.js](https://nextjs.org)
- [MongoDB](https://www.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)

## Acknowledgements
- [Radix UI](https://www.radix-ui.com) for accessible UI components.
- [Lucide icons](https://lucide.dev) for beauitful icons.
- [Date-fns](https://date-fns.org) for date formatting


   