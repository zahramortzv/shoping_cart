# NOVA — Curated Living & Style

A modern and responsive e-commerce application built with React, focused on delivering a clean, elegant, and intuitive shopping experience.

NOVA combines a minimalist aesthetic with practical shopping features, reusable components, and centralized state management.

## ✨ Features

- **Product Browsing:** Explore a collection of products with a clean and organized layout.
- **Product Details:** View individual product information on dedicated pages.
- **Search:** Find products quickly using the search functionality.
- **Shopping Cart:** Add products, remove items, and manage quantities.
- **Cart Management:** View cart items and calculate the total price.
- **Checkout:** Review your order and complete the checkout form.
- **Responsive Design:** Optimized layouts for different screen sizes.
- **Reusable Components:** Modular components for maintainable and scalable code.
- **State Management:** Centralized state management using React Context API and useReducer.
- **API Integration:** Fetch product data from an external API.

## 🛠️ Tech Stack

| Technology        | Purpose                        |
| ----------------- | ------------------------------ |
| React             | Building the user interface    |
| JavaScript (ES6+) | Application logic              |
| React Router DOM  | Client-side routing            |
| Context API       | Global state management        |
| useReducer        | Managing complex state updates |
| Fetch API         | Handling HTTP requests         |
| Tailwind CSS      | Styling and responsive layouts |
| LocalStorage      | Persisting cart data           |
| Vite              | Development and build tooling  |

## 📂 Project Structure

```text
src/
├── assets/
├── components/
│   ├── cart/
│   ├── common/
│   ├── home/
│   ├── layout/
│   ├── products/
│   └── reducers/
├── context/
│   ├── CartContext.jsx
│   └── ProductContext.jsx
├── pages/
│   ├── CheckoutPage.jsx
│   ├── DetailsPage.jsx
│   ├── HomePage.jsx
│   ├── NotFoundPage.jsx
│   └── ProductsPage.jsx
├── services/
│   └── config.js
├── utils/
│   └── cartUtils.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🌐 API

Product data is provided by the [DummyJSON Products API](https://dummyjson.com/docs/products).

The application uses API endpoints to retrieve product information and display it dynamically.

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/zahramortzv/shoping_cart
```

**2. Navigate to the project directory**

```bash
cd shoping_cart
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🎨 Design Concept

NOVA follows a Premium Minimal / Luxury Feminine Minimalism design direction.

The visual identity focuses on:

- Clean and spacious layouts
- Soft powder pink and dusty rose accents
- Elegant typography
- Minimalist product presentation
- A consistent and intuitive user experience

## 👩‍💻 Author

**Zahra Mortazavi**

Frontend Developer

[LinkedIn](https://www.linkedin.com/zahramortzv)
