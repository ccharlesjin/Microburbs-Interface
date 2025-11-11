# Belmont North Property Dashboard

A modern real estate dashboard built with **React** and **Material-UI**, presenting detailed property insights for the Belmont North area.

## Features
📊 **Real-time data:** Fetches the latest property data from the Microburbs API  
🔍 **Smart search:** Search by address, suburb, or description  
🎛️ **Advanced filters:** Filter by price range, bedroom count, and property type  
📱 **Responsive design:** Optimized for both desktop and mobile  
🎨 **Modern UI:** Elegant user experience with Material-UI components  
⚡ **High performance:** Optimized state management and filtering  

## Tech Stack
- **React 18** – Front-end framework  
- **TypeScript** – Type safety  
- **Material-UI** – UI component library  
- **Axios** – HTTP client  
- **Microburbs API** – Real estate data source  

## Getting Started

### Install dependencies
```bash
npm install
```

### Start the development server
```bash
npm start
```
The app will run at **http://localhost:3000**.

### Build for production
```bash
npm run build
```

## Project Structure
```
src/
├── components/          # React components
│   ├── PropertyCard.tsx       # Property card component
│   ├── PropertyFilters.tsx    # Filter component
│   └── PropertyDashboard.tsx  # Main dashboard component
├── services/           # API services
│   └── api.ts          # Microburbs API integration
├── types.ts            # TypeScript type definitions
├── App.tsx             # Root component
└── index.tsx           # Entry point
```

## API Usage
Uses the **Microburbs API sandbox endpoint**:

```
GET https://www.microburbs.com.au/report_generator/api/sandbox/suburb/properties?suburb=Belmont+North
```

**Headers:**
```
Authorization: Bearer test
Content-Type: application/json
```

## Data Display
The dashboard presents:
- Property price and type  
- Address details  
- Number of bedrooms, bathrooms, garages  
- Land size  
- Property description  
- Listing date  
- Geographic coordinates  

## Filtering & Search
Users can:
- Filter by price range (min/max)  
- Filter by minimum bedroom count  
- Filter by property type (house, unit, etc.)  
- Search by address, suburb, or text description  

## Responsive Design
Utilizes Material-UI’s Grid system:  
- **Desktop:** 4-column grid  
- **Tablet:** 2-column grid  
- **Mobile:** 1-column grid  

## Performance Optimization
- Uses `React.useMemo` to cache computed metrics  
- Efficient data-filtering algorithms  
- Supports lazy loading and virtualization  

## Browser Support
Chrome (recommended), Firefox, Safari, Edge  

## License
MIT License
