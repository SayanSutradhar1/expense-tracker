# Expense Tracker Documentation

## Overview

The **Expense Tracker** application is a web-based tool designed to help users manage their expenses efficiently. It allows users to add, edit, delete, and filter expenses, providing a clear summary of their spending habits. The application is built using modern technologies like Next.js, MongoDB, and Tailwind CSS, ensuring a responsive and user-friendly experience.

---

## Functionalities

### 1. Add Expenses
- Users can add new expenses by providing the following details:
  - **Amount**: The cost of the expense.
  - **Category**: The category of the expense (e.g., Food, Travel, Utilities).
  - **Note**: An optional note for additional details.
  - **Date**: The date of the expense.

### 2. Edit Expenses
- Users can modify the details of an existing expense, such as the amount, category, note, or date.

### 3. Delete Expenses
- Users can remove an expense from the list if it is no longer needed.

### 4. Filter Expenses
- Users can filter expenses by:
  - **Category**: View expenses belonging to a specific category.
  - **Month**: View expenses for a specific month.

### 5. Summary View
- The application provides a summary of expenses, including:
  - Total expenses for the selected period.
  - A category-wise breakdown of expenses.

### 6. Responsive Design
- The application is fully responsive, ensuring seamless usage across devices like desktops, tablets, and smartphones.

---

## How to Use

### Step 1: Add an Expense
1. Navigate to the "Add Expense" section.
2. Fill in the required fields (amount, category, note, and date).
3. Click the **Add** button to save the expense.

### Step 2: Edit an Expense
1. Locate the expense you want to edit in the list.
2. Click the **Edit** button next to the expense.
3. Update the fields as needed and click **Save**.

### Step 3: Delete an Expense
1. Locate the expense you want to delete in the list.
2. Click the **Delete** button next to the expense.
3. Confirm the deletion.

### Step 4: Filter Expenses
1. Use the filter options at the top of the page.
2. Select a category or month to filter the expenses.
3. The list will update to show only the filtered results.

### Step 5: View Summary
1. Navigate to the "Summary" section.
2. Review the total expenses and category-wise breakdown for the selected period.

---

## Components

### 1. **ExpenseForm**
- A reusable form component for adding and editing expenses.
- Fields: Amount, Category, Note, Date.

### 2. **ExpenseList**
- Displays a list of all expenses.
- Includes options to edit or delete each expense.

### 3. **FilterBar**
- Provides filtering options for category and month.

### 4. **SummaryCard**
- Displays the total expenses and category-wise breakdown.

### 5. **Navbar**
- A navigation bar for easy access to different sections of the application.

### 6. **Footer**
- A footer component with links to documentation and acknowledgments.

---

## Video Walkthrough



To better understand how to use the application, watch the video walkthrough below:

[![Expense Tracker Video Walkthrough](
    <video src="./demo.mp4" width="480" height="360" frameborder="0" allowfullscreen controls></video>
)]


---

## Additional Notes

- Ensure that the `.env.local` file is correctly configured with your MongoDB connection string and database name.
- For any issues or feature requests, please open an issue on the [GitHub repository](https://github.com/your-username/expense-tracker).

---

## Acknowledgments

- [Radix UI](https://www.radix-ui.com) for accessible components.
- [Lucide Icons](https://lucide.dev) for icons.
- [Date-fns](https://date-fns.org) for date utilities.

---

Let me know if you need further refinements or additional sections!