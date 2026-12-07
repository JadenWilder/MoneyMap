# MoneyMap

MoneyMap is a personal finance and budgeting application built with React. It helps users organize transactions, monitor budgets, manage savings goals, and convert currencies.

## Features

- **Dashboard:** View financial information in one place.
- **Transactions:** View transactions and individual transaction details.
- **Budgets:** Track spending by category using expense transactions.
- **Savings Goals:** Create and manage savings goals.
- **Currency Converter:** Convert amounts using an external exchange-rate API.
- **Authentication:** Register, log in, and log out using Supabase Auth.
- **Protected Routes:** Require authentication to access the main application.
- **Responsive Design:** Navigate the application on desktop and mobile screens.

## Technologies

- React
- JavaScript
- Vite
- React Router
- React Context API
- Supabase Authentication
- Exchange-rate API
- Vitest
- React Testing Library
- Vercel

## Installation

Clone the repository:

```bash
git clone https://github.com/JadenWilder/MoneyMap.git
cd MoneyMap
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Replace the example values with your own Supabase project URL and publishable key.

Start the development server:

```bash
npm run dev
```

## Application Routes

| Route | Description |
|---|---|
| `/login` | User login |
| `/register` | User registration |
| `/` | Dashboard |
| `/transactions` | Transaction list |
| `/transactions/:transactionId` | Transaction details |
| `/budgets` | Budget tracking |
| `/goals` | Savings goals |

The main application routes require authentication.

## Testing

Run the automated tests:

```bash
npm run test:run
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Deployment

MoneyMap is deployed using Vercel.

Live application:

https://money-xcov95orl-component-corner.vercel.app

GitHub repository:

https://github.com/JadenWilder/MoneyMap

The Vercel project requires the Supabase environment variables to be configured in its Environment Variables settings.

## Current Limitations and Future Improvements

- Financial records currently use application state and are not yet persisted to a user-specific database.
- Add Supabase database storage with Row Level Security for user-specific financial records.
- Expand accessibility and form validation.
- Add additional automated tests for edge cases and API failures.
- Continue improving the mobile interface and financial reporting features.

## Author

Jaden Wilder

Application Development II: Frontend
