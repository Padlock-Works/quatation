# WebQuote - Clear Project Estimates

WebQuote helps businesses explore the cost of a new website, a practical security review, or a booking system for a hotel or guesthouse. Estimates start at KES 15,000. The final price is confirmed after the project details and selected options are agreed.

## Features

- **Services for Growing Businesses:** Compare business websites, security reviews, and hotel or guesthouse booking systems.
- **Clear Price Estimate:** See how project size and selected options affect upfront and monthly costs.
- **Easy-to-understand Choices:** Compare options explained in everyday language.
- **Helpful Planning:** Use practical questions to clarify business needs, budget, and timing.
- **Easy to Share:** Copy an estimate or discuss it over WhatsApp.
- **Works on Any Screen:** Review options on a phone, tablet, or computer.

## Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your machine.

### 2. Installation
Clone the repository and install the dependencies:
```bash
git clone <repository-url>
cd quatation
npm install
```

### 3. Development
Start the local development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

The quote delivery action uses `254111250188` by default. To use another number, create a `.env.local` file:

```bash
VITE_WHATSAPP_NUMBER=254700000000
```

Use digits only, including the country code and without `+`, spaces, or leading text.

### 4. Production Build
To create a production-ready bundle:
```bash
npm run build
```
The output will be generated in the `dist/` directory.

### 5. Adding a Service
To add another service:
1. Add its prices, options, and customer-facing labels in `src/constants/pricingEngine.js`.
2. Add the service choice to `src/components/QuotationTool.jsx`.
3. Check that the quote labels and calculations are clear and accurate.

## Project Structure

- `src/constants/pricingEngine.js`: Service options, prices, and estimate calculations.
- `src/components/QuotationTool.jsx`: The main interactive component that handles state and UI rendering.
- `src/constants/index.jsx`: General website content (testimonials, features, etc.).

## License
This project is open-source and available under the MIT License.
