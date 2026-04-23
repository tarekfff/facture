# Factur - Smart Invoice Generator 🧾🚀

**Factur** is a powerful, lightweight, and modern mobile application built with **React Native (Expo)** designed to help small businesses, freelancers, and artisans in Algeria generate professional invoices, proforma invoices (Pro format), and delivery notes (Bons) directly from their phones.

![App Preview](https://via.placeholder.com/800x400?text=Factur+App+Preview) <!-- Replace with real screenshot if available -->

## ✨ Features

- **Multiple Formats**: Generate Normal Invoices, Proforma Invoices, and Delivery Notes with a single tap.
- **Automatic Calculations**: Enter quantity and price, and let the app handle the subtotals and grand totals.
- **Number to French Conversion**: Automatically converts the total amount into French words (e.g., `1500 DA` -> `Mille Cinq Cents DA`), a standard requirement for formal invoices.
- **Excel Export**: Generate perfectly formatted `.xlsx` files with professional borders, company branding, and A4-ready layouts.
- **Local History**: All your generated invoices are saved in a local **SQLite** database, allowing you to view, edit, or reshare them later.
- **Swipe to Manage**: Easily delete or manage your history with intuitive swipe gestures.
- **Instant Sharing**: Share your generated Excel files via Email, WhatsApp, or any other sharing app on your device.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Database**: [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- **Excel Generation**: [exceljs](https://github.com/exceljs/exceljs) & [xlsx-js-style](https://github.com/gitbrent/xlsx-js-style)
- **UI Components**: Native base components with custom styling for a premium feel.
- **Icons**: FontAwesome & Ionicons via `@expo/vector-icons`.

## 📊 Core Logic: Excel Generation

The app features a robust Excel generation engine located in `app/generateExcel.js`. Here's how it handles your data:

- **Professional Layout**: Automatically generates A4-compatible layouts with merged cells for branding and headers.
- **Smart Text Wrapping**: Item descriptions are scanned and wrapped with manual line breaks to ensure they fit within Excel cells.
- **Dynamic Row Height**: Row heights are calculated in real-time based on the amount of text in the description.
- **Styling Engine**: Uses `xlsx-js-style` to apply borders, font weights, and alignments that remain consistent across mobile and desktop Excel viewers.
- **Auto-Persistence**: Every time an Excel file is generated, its metadata and items are instantly backed up to the local SQLite database for history tracking.


## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Expo Go](https://expo.dev/go) app on your physical device or an emulator (Android/iOS).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/factur.git
   cd factur
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npx expo start
   ```

4. **Run on your device**:
   Scan the QR code with the Expo Go app (Android) or Camera app (iOS).

## 🏗️ Configuration

To protect your personal information, the app uses a configuration file for business details. Before running the app, follow these steps:

1.  **Copy the template**:
    ```bash
    cp constants/BusinessInfo.example.js constants/BusinessInfo.js
    ```
2.  **Fill in your details**: Open `constants/BusinessInfo.js` and update your Name, Address, NIF, etc. 

The `constants/BusinessInfo.js` file is ignored by Git to keep your data private.

## 📱 Screenshots

| Home (Invoice Creation) | History (SQLite Store) | Generated Excel |
| :---: | :---: | :---: |
| ![Home](https://via.placeholder.com/200x400) | ![History](https://via.placeholder.com/200x400) | ![Excel](https://via.placeholder.com/200x400) |

## 🤝 Contributing

Contributions are welcome! If you have a feature request or found a bug, feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
Built with ❤️ for Algerian Entrepreneurs.
