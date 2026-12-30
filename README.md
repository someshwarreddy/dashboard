# Enterprise Dashboard

A feature-oriented enterprise administration frontend built with **Angular 22**, **TypeScript**, **NgRx**, **Angular Signals**, and **SCSS**.

The application brings product management, user administration, orders, reports, notifications, authentication, and account settings into one dashboard interface. It demonstrates modern Angular patterns including standalone components, reactive state management, route guards, resolvers, HTTP interceptors, and automated testing.

> **Project scope:** This repository contains the Angular frontend. It consumes external sample APIs for product and order data and a separately running backend API for authentication and other administrative features.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [State Management](#state-management)
- [Project Structure](#project-structure)
- [Feature Details](#feature-details)
- [Routing and Access Control](#routing-and-access-control)
- [API Integration](#api-integration)
- [Internationalization](#internationalization)
- [Theme Management](#theme-management)
- [Getting Started](#getting-started)
- [Available Commands](#available-commands)
- [Testing](#testing)
- [Build Configuration](#build-configuration)
- [Development Practices](#development-practices)
- [Screenshots](#screenshots)
- [Known Setup Notes](#known-setup-notes)
- [Future Improvements](#future-improvements)

---

## Overview

Enterprise Dashboard is an Angular application that provides a shared administrative workspace for several business areas.

The frontend is organized by responsibility:

- **Pages** provide route-level screens.
- **Components** provide reusable interface building blocks.
- **Services** handle API communication and feature-level state.
- **NgRx Store** manages shared product, authentication, and order state.
- **Guards and resolvers** control route access and prepare route data.
- **Interceptors** apply common HTTP request behavior.
- **Models** define application data contracts.

The application uses Angular standalone components and provider-based configuration rather than a traditional root NgModule architecture.

---

## Features

### Authentication and account access

- Login and registration screens.
- Account activation screen.
- Authentication state managed with NgRx.
- Token persistence in browser local storage.
- Authentication restoration when the application starts.
- Protected product routes.
- Redirect to the login page when an unauthenticated user requests a protected route.
- Return-URL handling after login.
- Logout and token removal.
- Administrative route matching based on the user's role.

### Product management

- Product listing.
- Product details page.
- Product creation and editing forms.
- Product deletion with confirmation.
- Product search.
- 500 ms debounced search in NgRx Effects.
- Pagination.
- Price sorting.
- Search, page, and sort state reflected in URL query parameters.
- Product image selection and preview.
- Product form validation.
- Product details child routes for reviews and specifications.

### User administration

- User listing.
- Search and pagination.
- User details page.
- User registration by an administrator.
- Profile image upload.
- Resend account activation.
- User-related reporting.

### Orders

- Order listing.
- Order details retrieval through the order service.
- NgRx-based order state and effects.
- Additional effect workflows for loading multiple carts and dashboard summary data.

### Reports

- Reports section with child navigation.
- User reports.
- Signal-based report state.
- Legacy reports page.
- Feature-flag-based matching for the newer reports route.

### Notifications

- Notification sidebar using a named router outlet.
- Notification listing.
- Unread notification count.
- Mark one notification as read.
- Mark all notifications as read.
- Delete a notification.
- Administrative notification creation.
- Signal-based notification state, loading, and error handling.

### Settings and dashboard experience

- Profile settings screen.
- Profile update flow.
- Profile image upload from the dashboard layout.
- Light and dark theme selection.
- Language selection.
- Reusable dashboard layout, navigation, and notification components.
- Application message component for user feedback.

---

## Technology Stack

### Application

| Technology | Version / Package | Usage |
|---|---|---|
| Angular | 22.x | Frontend framework |
| TypeScript | 6.0.x | Application language |
| RxJS | 7.8.x | Asynchronous and reactive workflows |
| SCSS | Angular component styling | Component and global styles |
| tslib | 2.x | TypeScript runtime helpers |

### State management and translation

| Technology | Version / Package | Usage |
|---|---|---|
| NgRx Store | 22.0.0-beta | Shared application state |
| NgRx Effects | 22.0.0-beta | Side effects and API workflows |
| ngx-translate/core | 18.1.x | Translation service and pipe |
| ngx-translate/http-loader | Installed | Loads translation JSON resources |
| Angular Signals | Angular 22 | Feature and UI state |

### Development and testing

| Technology | Version / Package | Usage |
|---|---|---|
| Angular CLI | 22.0.x | Development and build commands |
| `@angular/build` | 22.0.x | Application builder and unit-test builder |
| Vitest | 4.x | Unit testing |
| Playwright | 1.64.x | Browser end-to-end testing |
| ESLint | 10.x | Static analysis |
| angular-eslint | 22.6.0 | Angular lint integration |
| TypeScript ESLint | 8.71.0 | TypeScript lint rules |
| Prettier | 3.8.x | Code formatting |
| jsdom | 28.x | DOM environment for tests |

---

## Architecture

The source is arranged around application responsibilities and business features.

```text
Angular Application
│
├── Presentation
│   ├── Layout
│   ├── Pages
│   └── Reusable Components
│
├── Application Logic
│   ├── Services
│   ├── Guards
│   ├── Resolvers
│   └── Interceptors
│
├── State
│   ├── NgRx Store
│   │   ├── Authentication
│   │   ├── Products
│   │   └── Orders
│   │
│   └── Angular Signals
│       ├── Users
│       ├── Reports
│       ├── Notifications
│       └── Theme / Settings UI
│
├── Data Contracts
│   └── Models
│
└── Backend / API Services
    ├── Sample product and order APIs
    └── Application backend API
```

### Standalone application setup

The application is bootstrapped from `src/main.ts` using `bootstrapApplication`.

Application-wide providers are configured in `src/app/app.config.ts`, including:

- Router with component input binding.
- NgRx Store.
- NgRx Effects.
- HttpClient with the authentication interceptor.
- ngx-translate with an HTTP translation loader.
- Browser global error listeners.

---

## State Management

The application combines NgRx and Angular Signals. Each is used for a different state-management responsibility.

### NgRx Store

The root store registers three reducers:

| Store key | Responsibility |
|---|---|
| `product` | Product data and product operations |
| `auth` | Authentication and current-user state |
| `orders` | Order data and order operations |

The NgRx implementation uses:

- Actions to describe events.
- Reducers to update state.
- Selectors to read state.
- Effects to coordinate asynchronous operations.
- Store selection in components, including signal-based selectors.

The effects are registered for `ProductEffects`, `AuthEffects`, and `OrderEffects`.

### Product state flow

A typical product request follows this flow:

1. A page dispatches a product action.
2. A product effect receives the action.
3. The effect calls `ProductService`.
4. The effect dispatches a success or failure action.
5. The reducer updates product state.
6. The page reads the state through selectors.

Product search uses `debounceTime(500)` and `distinctUntilChanged()` in the effect before issuing the search request.

### Authentication state flow

Authentication actions and effects handle login, registration, logout, and restoration of the current session.

On successful login, the token is stored in local storage. On application initialization, the app dispatches the restore-auth action. The restore effect reads the token and requests the logged-in user from the backend.

### Angular Signals

Signals are used for feature state where a dedicated NgRx store is not used.

Examples include:

- `Userstate` – user list, search, pagination, selected user, loading, and errors.
- `ReportState` – user report data, loading, and errors.
- `NotificationState` – notifications, unread count, loading, errors, and success feedback.
- `ThemeService` – current light or dark theme.
- Component-level state – menu visibility, upload progress, image errors, and form feedback.

---

## Project Structure

The following structure is based on the supplied project archive. It shows the main application files and feature folders; repetitive HTML, SCSS, and spec files are grouped for readability.

```text
enterprise-dashboard/
│
├── public/
│   ├── favicon.ico
│   └── i18n/
│       ├── en.json
│       ├── hi.json
│       ├── te.json
│       └── translations.ts
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── admin.routes.ts
│   │   │
│   │   ├── components/
│   │   │   ├── app-messages/
│   │   │   ├── navbar/
│   │   │   ├── notification-sidebar/
│   │   │   ├── product-card/
│   │   │   ├── product-details/
│   │   │   ├── product-form/
│   │   │   ├── product-list/
│   │   │   ├── product-reviews/
│   │   │   ├── product-search/
│   │   │   ├── product-specifications/
│   │   │   ├── role-selector/
│   │   │   └── unsaved-changes-dialog/
│   │   │
│   │   ├── features/
│   │   │   └── orders/
│   │   │       └── orders-page/
│   │   │
│   │   ├── guards/
│   │   │   ├── admin-match-guard.ts
│   │   │   ├── auth-child-guard.ts
│   │   │   ├── new-reports-match-guard.ts
│   │   │   └── unsaved-changes-guard.ts
│   │   │
│   │   ├── interceptors/
│   │   │   └── auth-interceptor.ts
│   │   │
│   │   ├── layout/
│   │   │   └── dashboard-layout/
│   │   │
│   │   ├── models/
│   │   │   ├── app-messages.model.ts
│   │   │   ├── managed-user.ts
│   │   │   ├── notification.ts
│   │   │   ├── order.ts
│   │   │   ├── product.ts
│   │   │   └── user-report.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── activate-page/
│   │   │   ├── login-page/
│   │   │   ├── not-found-page/
│   │   │   ├── notification-create-page/
│   │   │   ├── old-reports-page/
│   │   │   ├── product-details-page/
│   │   │   ├── product-form-page/
│   │   │   ├── product-page/
│   │   │   ├── register-page/
│   │   │   ├── reports-page/
│   │   │   ├── settings-page/
│   │   │   ├── unauthorized-page/
│   │   │   ├── user-details-page/
│   │   │   ├── user-registration/
│   │   │   ├── user-reports-page/
│   │   │   └── users-page/
│   │   │
│   │   ├── resolvers/
│   │   │   └── product.resolver.ts
│   │   │
│   │   ├── services/
│   │   │   ├── app-message.ts
│   │   │   ├── auth.ts
│   │   │   ├── language.ts
│   │   │   ├── notification-state.service.ts
│   │   │   ├── notification.service.ts
│   │   │   ├── order.service.ts
│   │   │   ├── product.service.ts
│   │   │   ├── report-state.service.ts
│   │   │   ├── report.service.ts
│   │   │   ├── settings-state.ts
│   │   │   ├── settings.ts
│   │   │   ├── theme.ts
│   │   │   ├── user.report.ts
│   │   │   ├── user.ts
│   │   │   └── userstate.ts
│   │   │
│   │   ├── shared/
│   │   │   ├── click-outside.ts
│   │   │   └── validators/
│   │   │       ├── email-availability.validator.ts
│   │   │       ├── no-whitespace.validator.ts
│   │   │       └── product.validators.ts
│   │   │
│   │   ├── store/
│   │   │   ├── auth.actions.ts
│   │   │   ├── auth.effects.ts
│   │   │   ├── auth.guard.ts
│   │   │   ├── auth.reducer.ts
│   │   │   ├── auth.selectors.ts
│   │   │   ├── order.actions.ts
│   │   │   ├── order.effects.ts
│   │   │   ├── order.reducer.ts
│   │   │   ├── order.selectors.ts
│   │   │   ├── product.actions.ts
│   │   │   ├── product.effects.ts
│   │   │   ├── product.reducer.ts
│   │   │   └── product.selectors.ts
│   │   │
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   └── app.scss
│   │
│   ├── main.ts
│   └── styles.scss
│
├── e2e/
│   ├── fixtures/
│   ├── helpers/
│   ├── app.spec.ts
│   ├── product.spec.ts
│   └── productform.spec.ts
│
├── angular.json
├── eslint.config.js
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.spec.json
└── README.md
```

### Folder responsibilities

| Folder | Responsibility |
|---|---|
| `admin` | Administrative child route definitions |
| `components` | Reusable UI components |
| `features` | Feature-oriented page implementations, including orders |
| `guards` | Route matching and navigation protection |
| `interceptors` | Common HTTP request handling |
| `layout` | Main dashboard shell and navigation layout |
| `models` | TypeScript interfaces and data models |
| `pages` | Route-level screens |
| `resolvers` | Data preparation before route activation |
| `services` | API communication and feature state services |
| `shared` | Shared directives and validators |
| `store` | NgRx actions, reducers, selectors, effects, and auth guard |

---

## Feature Details

### Authentication

Authentication screens are outside the dashboard layout:

- `/login`
- `/register`
- `/activate`

The authentication service communicates with the backend for registration, login, email availability checks, account activation, and logged-in user retrieval.

The authentication interceptor reads the token from local storage and attaches it as a Bearer authorization header to requests, except requests whose URL contains `/api/auth/`.

### Product management

The product feature is built from page-level components and smaller reusable components.

The product page composes the product list, product search, and product form components. Product state is selected from NgRx using `selectSignal`.

The product service currently uses the DummyJSON products API for listing, searching, creating, updating, deleting, and retrieving product records.

Product search and sorting are represented in URL query parameters. The product effect applies a 500 ms debounce to search actions.

Product details use a resolver. If the requested product is not already available in the selected product state, the resolver dispatches a load action and waits for the corresponding success or failure action.

The product form uses custom validators and an unsaved-changes confirmation flow.

### User administration

User API requests are handled by the user service. The user state service uses Signals and RxJS to manage:

- User records.
- Search text.
- Current page and page size.
- Total users and calculated page count.
- Selected user details.
- Loading and error states.

User search uses a 500 ms debounce and `distinctUntilChanged()`.

The user interface also supports viewing user details, uploading profile images, and resending activation messages.

### Orders

The order service currently retrieves cart records from the DummyJSON carts API.

Order actions, reducers, selectors, and effects are maintained in the NgRx store. The effects include order loading, refreshing, loading multiple carts concurrently or sequentially, and requesting a dashboard summary.

### Reports

The reports route contains child routes and a user reports page.

`ReportService` retrieves user report data from the backend. `ReportState` stores the report result, loading state, and error state using Angular Signals.

The newer reports route is controlled by `newReportsMatchGuard`, which reads the `newReports` feature flag from the environment configuration.

### Notifications

The notification service communicates with the backend notification endpoints.

The notification state service uses Signals to manage notification records, unread count, loading state, errors, success feedback, and sidebar close requests.

The dashboard opens notifications through the named `sidebar` router outlet, keeping the notification panel separate from the primary page outlet.

### Settings, language, and theme

The settings page uses NgRx authentication state for the current user and profile update flow.

The dashboard uses `ThemeService` to manage light and dark themes. The selected theme is stored in local storage and applied to the document root through the `data-theme` attribute.

The application uses ngx-translate with JSON resources in `public/i18n`. English, Hindi, and Telugu translation files are present. The dashboard also contains a `LanguageService` for supported language selection and local storage persistence.

---

## Routing and Access Control

The main route configuration is in `src/app/app.routes.ts`. Administrative child routes are in `src/app/admin/admin.routes.ts`.

### Main routes

| Route | Screen / purpose |
|---|---|
| `/` | Redirects to `/products` |
| `/login` | Login |
| `/register` | Registration |
| `/activate` | Account activation |
| `/products` | Product listing |
| `/products/new` | Create product |
| `/products/:id/edit` | Edit product |
| `/products/:id` | Product details |
| `/products/:id/reviews` | Product reviews child route |
| `/products/:id/specifications` | Product specifications child route |
| `/orders` | Orders |
| `/notifications` | Notification sidebar named outlet |
| `/unauthorized` | Unauthorized page |
| `**` | Not-found page |

### Administrative routes

Administrative routes are lazy-loaded through `admin.routes.ts`.

| Route | Screen / purpose |
|---|---|
| `/admin/users` | User list |
| `/admin/users/:id` | User details |
| `/admin/reports` | Reports redirect |
| `/admin/reports/users` | User reports |
| `/admin/oldreports` | Legacy reports |
| `/admin/user-registration` | Administrative user registration |
| `/admin/notifications/create/:userId` | Create notification for a user |
| `/admin/settings` | Settings |

### Guards and route data

The source includes the following route protection and matching mechanisms:

- `authGuard` waits for authentication initialization and redirects unauthenticated users to `/login`, preserving the requested URL in a `returnUrl` query parameter.
- `adminMatchGuard` checks the current user and permits the administrative route only for an admin; other users are directed to `/unauthorized`.
- `unsavedChangesGuard` delegates the navigation decision to the component's `canDeactivate()` method.
- `newReportsMatchGuard` reads a feature flag to decide whether the new reports route can match.
- `authChildGuard` is present in the product details child route configuration.

The product details route also uses `productResolver` to obtain the requested product before displaying the route.

---

## API Integration

The frontend communicates with more than one API source.

### Sample API

The product service uses:

```text
https://dummyjson.com/products
```

The order service uses:

```text
https://dummyjson.com/carts
```

These endpoints provide sample product and cart data for the frontend.

### Application backend

The application services use a locally hosted backend base URL:

```text
http://localhost:5000/api
```

The inspected service implementations include these endpoint groups:

| Service | API area | Examples of operations |
|---|---|---|
| AuthService | `/auth` and `/users` | Login, registration, email check, activation, current user |
| User service | `/users` | User listing, details, profile image upload, creation, resend activation |
| ReportService | `/reports` | User reports |
| NotificationService | `/notifications` | List, unread count, mark read, mark all read, delete, create |
| SettingsService | `/users` | Get and update current profile |

The backend must be running and reachable for these features to work.

> **Configuration note:** The inspected services currently contain local API URL strings. Before deploying to another environment, centralize these URLs in environment configuration and provide the appropriate development and production values.

---

## Internationalization

The project includes ngx-translate and translation resources in `public/i18n`.

| Language | Code | Resource |
|---|---|---|
| English | `en` | `en.json` |
| Hindi | `hi` | `hi.json` |
| Telugu | `te` | `te.json` |

The translation loader is configured with the `/i18n/` prefix and `.json` suffix. The application initializes English as its fallback and initial language, then applies a supported saved language during application initialization.

---

## Theme Management

The `ThemeService` exposes a Signal containing the current theme.

Supported themes:

- Light
- Dark

The service reads the saved theme from local storage, applies the theme to the root document element, and persists changes when the user switches themes.

---

## Getting Started

### Prerequisites

Install:

- Node.js compatible with the Angular 22 toolchain.
- npm 11.13.0 (the package manager declared by this project).
- Git.

Check your installed versions:

```bash
node --version
npm --version
```

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Open the project directory

```bash
cd enterprise-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the backend

Start the separate backend service required by authentication, user, report, notification, and settings features.

The inspected service URLs expect the backend at:

```text
http://localhost:5000
```

### 5. Start the Angular development server

```bash
npm start
```

Open:

```text
http://localhost:4200
```

The development server uses the development build configuration by default.

---

## Available Commands

The following scripts are defined in `package.json`.

| Command | Description |
|---|---|
| `npm start` | Starts the Angular development server |
| `npm run build` | Builds the application using the default production configuration |
| `npm run watch` | Runs a development build in watch mode |
| `npm test` | Runs unit tests through Angular CLI and Vitest |
| `npm run lint` | Runs the configured Angular ESLint target |
| `npm run e2e` | Runs Playwright end-to-end tests |
| `npm run e2e:ui` | Opens Playwright UI mode |

To install the Playwright browser binaries on a new machine:

```bash
npx playwright install
```

---

## Testing

### Unit tests – Vitest

The Angular project uses the `@angular/build:unit-test` builder and Vitest.

Run:

```bash
npm test
```

The source archive contains unit-test spec files alongside application components, services, guards, interceptors, and store logic.

The test files cover areas such as:

- Components and pages.
- Services.
- Authentication and route guards.
- HTTP interceptor behavior.
- NgRx actions, reducers, selectors, and effects.

### End-to-end tests – Playwright

Playwright tests are located in the `e2e/` directory.

The inspected test files include:

- `app.spec.ts`
- `product.spec.ts`
- `productform.spec.ts`

The tests cover application loading, login and registration UI, authentication flows, product listing, product navigation, pagination, search, sorting, product form validation, image selection, and unsaved-change interactions.

Run the suite:

```bash
npm run e2e
```

Open Playwright UI mode:

```bash
npm run e2e:ui
```

The Playwright configuration uses:

- `./e2e` as the test directory.
- Chromium desktop configuration.
- HTML reporting.
- Screenshots on failure.
- Tracing on the first retry.
- The Angular development server at `http://localhost:4200`.

---

## Build Configuration

The project uses the modern Angular application builder:

```text
@angular/build:application
```

The main build configuration is defined in `angular.json`.

### Production configuration

The production build includes:

- Production environment file replacement.
- Output hashing.
- Initial bundle budgets.
- Component stylesheet budgets.

Configured budgets:

| Budget | Warning | Error |
|---|---:|---:|
| Initial bundle | 500 kB | 1 MB |
| Any component stylesheet | 4 kB | 8 kB |

### Development configuration

The development build configuration:

- Disables optimization.
- Disables license extraction.
- Enables source maps.

The build target defaults to production, while the development server defaults to the development configuration.

Run a production build:

```bash
npm run build
```

Run a development watch build:

```bash
npm run watch
```

---

## Development Practices

The project demonstrates the following practices:

- Standalone Angular components.
- Feature-oriented source organization.
- Separation of page components and reusable components.
- Angular dependency injection.
- NgRx for shared application state.
- Signals for feature and UI state.
- RxJS operators for asynchronous workflows.
- Typed models for application data.
- Route guards and resolvers.
- HTTP interceptors.
- Reactive forms and custom validators.
- URL query parameters for product search, sorting, and pagination.
- Unit and end-to-end tests.
- ESLint and Prettier tooling.

---

