# WebQuote - Multi-Service Quotation Platform

WebQuote is a professional quotation and pricing platform for web development, cybersecurity, and lodging booking systems.

## Features

- **Multiple Services:** Choose Web Development, Cybersecurity, or Lodging Booking Systems.
- **Interactive Pricing Engine:** Dynamic calculations based on project scale, features, and infrastructure.
- **Planning Questions:** Practical prompts to guide client discovery conversations.
- **Project Guidance:** Clear recommendations tailored to each service.
- **Centralized Pricing Engine:** Service types, rates, and calculations are maintained in one decoupled engine.
- **Responsive Design:** Fully optimized for mobile use during live client demos.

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

### 5. Adding New Services
The platform is designed for easy extension. To add a new service (for example, Graphic Design):
1. Open `src/constants/pricingEngine.js`.
2. Add a new service entry to the `SERVICES` object following the established schema.
3. The UI will automatically detect and render the new service option.

## Project Structure

- `src/constants/pricingEngine.js`: The "brain" of the app. Contains all pricing data and calculation logic.
- `src/components/QuotationTool.jsx`: The main interactive component that handles state and UI rendering.
- `src/constants/index.jsx`: General website content (testimonials, features, etc.).

## License
This project is open-source and available under the MIT License.
