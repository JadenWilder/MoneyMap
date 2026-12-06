# MoneyMap

MoneyMap is a personal finance management application built with React. It helps users organize transactions, monitor budgets, track savings goals, and convert currencies.

## Features

- Dashboard with financial summaries
- Income and expense transaction management
- Transaction details
- Category-based budget tracking
- Automatic budget spending calculations based on expense transactions
- Savings goal management
- Currency conversion using ExchangeRate-API
- Supabase authentication with registration, login, and logout
- Protected application routes
- Responsive user interface

## Technologies

- React
- JavaScript
- Vite
- React Router
- React Context API
- Supabase Authentication
- ExchangeRate-API
- Vitest
- React Testing Library
- CSS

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
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Start the development server:

```bash
npm run dev
```

## Application Routes

| Route | Description |
|---|---|
| `/login` | User login |
| `/register` | Account registration |
| `/` | Dashboard |
| `/transactions` | Transaction management |
| `/transactions/:transactionId` | Transaction details |
| `/budgets` | Budget management |
| `/goals` | Savings goals |

Financial application routes require authentication.

## Testing

Run all tests:

```bash
npm run test:run
```

Run ESLint:

```bash
npm run lint
```

Build the application:

```bash
npm run build
```

## Deployment

MoneyMap is deployed using Vercel.

The production deployment URL will be added here.

## Security

- Supabase manages user authentication and sessions.
- The frontend uses a Supabase publishable key.
- Secret keys must never be included in frontend code.
- Environment variables are excluded from Git.
- React JSX escaping helps prevent unsafe HTML injection.
- Protected routes restrict access to authenticated application pages.

Note: The current financial data is managed in React application state. It is not yet stored as separate user-owned financial records in a database.

## Future Improvements

- Persistent user-specific financial records
- Additional transaction reports and charts
- Recurring transactions
- More extensive accessibility improvements
- Enhanced server-side security architecture

## Author

Developed as a final project for Application Development II: Frontend.