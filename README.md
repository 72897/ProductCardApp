# ProductCardApp

A React Native application showcasing a dynamic product catalog with interactive features like adding items to the cart, toggling favorites, and a responsive UI that adapts to light and dark themes.

## Features

- **Product Catalog**: Display products with images, names, prices, and sale badges.
- **Interactive Cart**: Add products to the cart and view them on a separate screen.
- **Favorites**: Toggle favorite status for products.
- **Responsive UI**: Adapts to light and dark themes based on system preferences.
- **Animations**: Smooth animations for product cards and interactions.

## Technologies Used

- **React Native**
- **Expo**
- **React Navigation**
- **React Context API**
- **Ionicons**

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- Expo CLI (`npm install -g expo-cli`)
- Git

### Clone the Repository

```bash
git clone https://github.com/72897/ProductCardApp.git
cd ProductCardApp
```

### Install Dependencies

```bash
npm install
```

### Run the Application

For iOS:
```bash
npx expo start --ios
```

For Android:
```bash
npx expo start --android
```

For Web:
```bash
npx expo start --web
```

### Run on a Physical Device

Install the Expo Go app, scan the QR code, and the app will open.

## Directory Structure

- `components/`: UI components like `ProductCard`, `HomeScreen`, `CartScreen`.
- `assets/`: Images and static assets.
- `App.js`: Main entry point.
- `package.json`: Dependencies and project metadata.

## Contributing

Fork the repository, submit issues, and create pull requests. Contributions welcome!

## License

MIT License.
