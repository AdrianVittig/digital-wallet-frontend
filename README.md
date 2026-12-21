# Digital Wallet Frontend – Documentation

## 1. Overview

React + TypeScript single-page app built with Vite. It uses React Router, Recharts, React Hot Toast and the React Context API, and consumes a Spring Boot REST API at `http://localhost:8084/api`.

```
src/
├── api/          # apiClient.ts
├── components/   # UI components
├── context/      # AuthContext, AuthProvider, useAuth
│   └── data/     # DataContext, DataProvider, useChartData
├── pages/        # Route pages
├── service/      # authService, transferService, walletService
├── types/        # Auth, Chart, Transfer, Wallet
├── utils/        # authHelpers, createChartData, enums, monthSummary
├── App.tsx       # Renders HomePage
└── main.tsx      # Providers and routes
```

## 2. Routing

Defined in `main.tsx`, inside `BrowserRouter` and `AuthProvider`, with a global `Toaster`.

| Path         | Renders            | Protected | DataProvider |
| ------------ | ------------------ | --------- | ------------ |
| `/`          | `App` → `HomePage` | Yes       | Yes          |
| `/analytics` | `AnalyticsPage`    | Yes       | Yes          |
| `/profile`   | `ProfilePage`      | Yes       | No           |
| `/login`     | `LoginPage`        | No        | No           |
| `/register`  | `RegisterPage`     | No        | No           |

## 3. API client

`fetchAuthenticated(endpoint, options, jwtToken)` in `api/apiClient.ts`:

- prefixes the endpoint with `API_URL`
- adds the `Authorization: Bearer <token>` header
- throws an `Error` with the status code if the response is not OK
- returns the parsed JSON, or `undefined` if the body is empty

`login` and `register` use `fetch` directly, because there is no token yet.

## 4. Services

All authenticated functions return early if there is no token.

### authService

| Function             | Request                      | Behaviour                                                       |
| -------------------- | ---------------------------- | --------------------------------------------------------------- |
| `login`              | `POST /auth/login`           | Returns the token, throws on failure                            |
| `register`           | `POST /auth/register`        | Returns the token, throws on failure                            |
| `getCurrentUserInfo` | `GET /auth/me`               | Shows a toast on failure                                        |
| `changePassword`     | `POST /auth/change-password` | On success shows a toast and logs out; on failure shows a toast |

### transferService

| Function                      | Request                                    | Behaviour                             |
| ----------------------------- | ------------------------------------------ | ------------------------------------- |
| `getTransfers`                | `GET /transfers?<filters>`                 | Skips empty filters; toast on failure |
| `createTransfer`              | `POST /transfers`                          | Errors are handled by the caller      |
| `getMonthlyStatistics`        | `GET /transfers/monthly`                   | Errors propagate                      |
| `getExpensesForAllCategories` | `GET /transfers/monthly/expenses/category` | Errors propagate                      |

### walletService

| Function    | Request       | Behaviour                |
| ----------- | ------------- | ------------------------ |
| `getWallet` | `GET /wallet` | Shows a toast on failure |

## 5. Context

### Authentication

- **`AuthContext`** holds `token`, `contextLogin`, `contextRegister`, `contextLogout`.
- **`AuthProvider`** reads the initial token from `localStorage`, stores it on login and register, removes it on logout, and sets a timer that logs out when the JWT expires.
- **`useAuth()`** returns the context.

### Chart data

- **`DataContext`** holds `chartPoints`, `monthSummary`, `categoryPoints`.
- **`DataProvider`** loads the monthly statistics, then the category expenses. It builds the chart points and the current month summary. It renders its children only after the summary exists.
- **`useChartData()`** returns the context.

## 6. Types

### Auth.ts

| Type                       | Fields                                                                      |
| -------------------------- | --------------------------------------------------------------------------- |
| `LoginRequest`             | `email`, `password`                                                         |
| `RegisterRequest`          | `email`, `password`, `confirmPassword`                                      |
| `ChangePasswordRequestDto` | `oldPassword`, `newPassword`                                                |
| `AuthSuccessfulResponse`   | `token`                                                                     |
| `AuthContextType`          | `token: string \| null`, `contextLogin`, `contextRegister`, `contextLogout` |

### Chart.ts

| Type                   | Fields                                                                |
| ---------------------- | --------------------------------------------------------------------- |
| `ChartPoint`           | `label`, `income?`, `expense`                                         |
| `MonthlyStatistics`    | `month`, `year`, `expense`, `income`, `changeIncome`, `changeExpense` |
| `ExpensesByCategories` | `expense`, `category`, `changeIncome`, `changeExpense`                |
| `DataContextType`      | `chartPoints`, `monthSummary`, `categoryPoints`                       |

### Transfer.ts

| Type               | Fields                                                                       |
| ------------------ | ---------------------------------------------------------------------------- |
| `TransferRequest`  | `toIban`, `amount`, `category`, `description`                                |
| `TransferResponse` | `id`, `fromIban`, `toIban`, `amount`, `category`, `description`, `createdAt` |
| `TransferFilters`  | `minAmount?`, `maxAmount?`, `fromDate?`, `toDate?`, `category?`              |

### Wallet.ts

| Type             | Fields                                               |
| ---------------- | ---------------------------------------------------- |
| `WalletResponse` | `id`, `currentBalance`, `iban`, `userId`             |
| `MonthSummary`   | `income`, `expense`, `changeIncome`, `changeExpense` |

## 7. Pages

| Page            | Content                                                                                               |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `HomePage`      | Loads wallet and transfers; shows `Wallet`, `TransferList`, `TransferForm` and the monthly line chart |
| `AnalyticsPage` | Line chart, expenses by month, expenses by category                                                   |
| `ProfilePage`   | `NavigationBar` and `ProfileInfo`                                                                     |
| `LoginPage`     | `LoginForm`                                                                                           |
| `RegisterPage`  | `RegisterForm`                                                                                        |

## 8. Components

| Component                    | Props                        | Description                                           |
| ---------------------------- | ---------------------------- | ----------------------------------------------------- |
| `NavigationBar`              | –                            | Links to Home, Analytics, Profile and a logout button |
| `ProtectedRoute`             | `children`                   | Redirects to `/login` without a token                 |
| `LoginForm`                  | –                            | Email and password; navigates to `/`                  |
| `RegisterForm`               | –                            | Email, password, confirmation; navigates to `/`       |
| `Wallet`                     | `wallet`, `monthSummary`     | Balance, IBAN with copy button, monthly summary       |
| `TransferForm`               | `onSuccess`                  | Creates a transfer                                    |
| `TransferList`               | `transferList`, `setFilters` | Transfer history and the filter form                  |
| `TransferFiltersForm`        | `setFilters`                 | Amount, date and category filters with reset          |
| `MonthSummaryChartData`      | `data`                       | Line chart of income and expenses                     |
| `ExpensesByMonthPieChart`    | `data`                       | Half pie chart of expenses by month                   |
| `ExpensesByCategoryPieChart` | `data`                       | Pie chart of expenses by category                     |
| `ProfileInfo`                | –                            | Account email and password change form                |

## 9. Utilities

| Function / constant            | File                 | Description                                                                               |
| ------------------------------ | -------------------- | ----------------------------------------------------------------------------------------- |
| `getTokenExp`                  | `authHelpers.ts`     | Milliseconds left until the JWT expires                                                   |
| `createChartData`              | `createChartData.ts` | Monthly statistics → chart points (`year/month`)                                          |
| `createChartDataForCategories` | `createChartData.ts` | Category expenses → chart points                                                          |
| `calculateMonthSummary`        | `monthSummary.ts`    | Current month totals and % change from the previous month                                 |
| `TransferCategory`             | `enums.ts`           | `FOOD`, `TRANSPORT`, `BILLS`, `ENTERTAINMENT`, `SHOPPING`, `HEALTH`, `EDUCATION`, `OTHER` |

