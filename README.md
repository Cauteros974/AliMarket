# 🛍️ AliMarket

**AliMarket** is a mobile marketplace application built with React Native, Expo, and TypeScript. Inspired by popular ecommerce platforms, the project provides users with a convenient interface for browsing products, managing their shopping cart, placing orders, and tracking purchases.

## ✨ Key Features

### 🏠 Home Screen
- Browse popular and recommended products.
- Search for products.
- View recently visited products.
- Explore recommendations and curated collections.

### 🔎 Product Catalog
- Browse product categories and subcategories.
- Search for products.
- Sort products by price, rating, and popularity.
- Filter products.
- Compare products.

### 📦 Product Details
- View detailed product information.
- Browse product images and descriptions.
- View seller information.
- Check ratings and reviews.
- Explore similar products.
- Add products to favorites or the shopping cart.

### 🛒 Shopping Cart & Checkout
- Add and remove products.
- Update product quantities.
- Apply discount coupons.
- Calculate the total price.
- Place orders.

### ❤️ Favorites
- Save favorite products.
- Manage the favorites list.
- Create product collections.

### 👤 User Profile
- Manage user profile information.
- View order history.
- Manage delivery addresses.
- Manage payment methods.
- Configure application settings.
- Access notifications and customer support.

### 🚚 Orders & Delivery
- View order history.
- Access detailed order information.
- Track delivery progress using a demo tracking system.
- View order statuses.

### ⚙️ Additional Features
- Product comparison.
- QR code scanner.
- Push notifications (demo implementation).
- Seasonal interface themes.
- Theme and language settings.
- Animated UI elements.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development environment and tooling |
| TypeScript | Static typing and code safety |
| Zustand | Global state management |
| React Navigation | Screen navigation |
| Expo Notifications | Notification management |
| Expo Camera | Camera and QR code scanning |
| React Native StyleSheet | UI styling |
| AsyncStorage | Local data storage, if configured |

## 📁 Project Structure

```text
AliMarket/
│
├── assets/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── CompareButton.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SearchSuggestions.tsx
│   │   ├── AllFiltersModal.tsx
│   │   └── ...
│   │
│   ├── data/
│   │   └── products.ts
│   │
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── CatalogScreen.tsx
│   │   ├── CartScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── ProductDetailsScreen.tsx
│   │   ├── OrdersScreen.tsx
│   │   ├── OrderDetailsScreen.tsx
│   │   ├── OrderTrackingScreen.tsx
│   │   ├── CheckoutScreen.tsx
│   │   └── ...
│   │
│   ├── store/
│   │   └── useShopStore.ts
│   │
│   ├── theme/
│   │   └── colors.ts
│   │
│   ├── types/
│   │   └── product.ts
│   │
│   └── utils/
│       └── format.ts
│
├── App.tsx
├── package.json
└── tsconfig.json
```

*The structure above is provided as a general reference. The actual project structure may vary.*

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone <https://github.com/Cauteros974/AliMarket>
```

### 2. Navigate to the project directory

```bash
cd AliMarket
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npx expo start
```

Once Expo starts, you can open the application using Expo Go or launch it in a compatible emulator.

## 🧩 Application Architecture

The project follows a component-based architecture:

- **Screens** — application screens.
- **Components** — reusable UI components.
- **Store** — global application state management.
- **Data** — demo product and seller data.
- **Navigation** — screen routing and navigation.
- **Types** — TypeScript types and interfaces.
- **Utils** — utility functions.

Zustand is used for state management, providing a centralized way to handle the shopping cart, favorites, orders, and other application data.

## 📌 Project Status

<badge>In Development</badge>

AliMarket is currently under active development. The main focus is on building a complete marketplace user interface, implementing core application features, and establishing a maintainable project architecture.

At this stage, the application uses demo data. A fully integrated backend infrastructure and real payment processing systems are not included in the current implementation.

## 🎯 Project Goals

- Gain practical experience in React Native development.
- Improve TypeScript skills.
- Learn and apply global state management with Zustand.
- Build a scalable component-based architecture.
- Implement the core functionality of a modern ecommerce application.
- Improve UI/UX development skills.

---

**AliMarket** is a practical learning project demonstrating the development of a mobile ecommerce application using a modern JavaScript and TypeScript technology stack.

https://github.com/user-attachments/assets/30d256b9-c5cc-405c-b6ba-0bd8a4c663f8
