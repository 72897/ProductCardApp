# ProductCardApp

A React Native application showcasing a dynamic product catalog with interactive features like adding items to the cart, toggling favorites, and a responsive UI that adapts to light and dark themes.

## The problem it solves

This is a mobile practice project. It works on things that annoy people in shop apps: long lists with no search, a cart that forgets and a white screen at night.

**What users run into**

- Finding one product means scrolling through all of them
- Cart and favourites are empty after closing the app
- The app ignores the dark mode of the phone

## Features

- **Product Catalog**: Display products with images, names, prices, and sale badges.
- **Search and sorting**: Find products by name, category, sale or price.
- **Cart**: Quantities and total, kept after the app is closed.
- **Orders**: A list of past demo orders on the device, with totals and "order again". Nothing is really bought.
- **Suggestions**: The cart names the cheapest product that makes delivery free.
- **Delivery**: Costs are part of the total, and the cart says how much is missing for free delivery.
- **Favorites**: Save products and show only those.
- **Responsive UI**: Adapts to light and dark themes based on system preferences.
- **Animations**: Smooth animations for product cards and interactions.

## Technologies Used

- **React Native**
- **Expo**
- **React Navigation**
- **React Context API**
- **Ionicons**

## How to run it

1. Install [Node.js](https://nodejs.org) 22 or newer.

2. On this page, click the green **Code** button, then **Download ZIP**. Extract the ZIP file.

3. Open the extracted folder. On Windows, click the address bar, type `cmd` and press Enter. A black window opens in this folder.

4. Install the libraries. This is needed only once.

   ```bash
   npm install
   ```

5. Start the app in the browser.

   ```bash
   npm run web
   ```

6. It opens at http://localhost:8081.

To stop the app, press Ctrl + C in the black window. To use it on a phone or in an emulator, see the steps below.

## Setup Instructions

### Prerequisites

- Node.js 22 or newer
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
