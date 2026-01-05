# Stock Trading Platform Backend

A production-grade, modular monolithic Node.js backend for a simulated stock trading platform. The application is designed with strict module isolation (Instruments, Orders, Trades, Portfolio) to support future migration to microservices.

## 🚀 Setup and Run Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository (or extract the project files).
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
Start the server in production/standard mode:
```bash
npm start
```
The server will start at **http://localhost:3000**.

### Running Tests
Execute the test suite using Jest:
```bash
npm test
```

---

## 📖 API Details

The application provides a RESTful API documented via Swagger/OpenAPI.

**Documentation UI**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### Core Endpoints

| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| **Instruments** | `GET` | `/api/v1/instruments` | Get list of tradable instruments |
| **Orders** | `POST` | `/api/v1/orders` | Place a new order (MARKET or LIMIT) |
| **Orders** | `GET` | `/api/v1/orders/{id}` | Get status of a specific order |
| **Trades** | `GET` | `/api/v1/trades` | Get history of executed trades |
| **Portfolio** | `GET` | `/api/v1/portfolio` | Get current user portfolio holdings |

### SDK
A Javascript SDK is provided in `src/sdk/TradingSDK.js` to simplify API interactions.

```javascript
const TradingSDK = require('./src/sdk/TradingSDK');
const sdk = new TradingSDK();

// Example Usage
await sdk.getInstruments();
await sdk.placeOrder({
    symbol: 'AAPL',
    side: 'BUY',
    orderType: 'MARKET',
    quantity: 10
});
```

---

## 🧠 Assumptions & Design Decisions

### Architecture
- **Modular Monolith**: functionality is split into strictly isolated modules (`src/modules/*`) to allow easier extraction into microservices later.
- **In-Memory Storage**: Data is stored using Javascript `Map` and `Array` structures. **Usage implies data is lost when the server restarts.**

### Business Logic
1. **Single User Simulation**: The system mimics a single-user environment. Authentication is mocked, and all portfolio/trade operations apply to this single user.
2. **Order Execution**:
   - **MARKET Orders**: Executed **immediately** at the instrument's `lastTradedPrice`.
   - **LIMIT Orders**: Validated and stored in a `PLACED` state. In this simulation, they **do not execute** or match.
3. **No Order Book**: There is no complex matching engine. Fills are instant for Market orders based on static price data.
4. **Portfolio Checks**:
   - `SELL` orders validate that the user has sufficient quantity in their portfolio.
   - Short selling is not supported in this version.
5. **Concurrency**: Node.js single-threaded event loop handles the operations. No specialized locking is implemented for the in-memory data structures.

### Dependencies
- **Express**: Web framework.
- **Jest/Supertest**: Testing framework.
- **Joi**: Request validation.
- **Swagger UI**: API documentation.

- <img width="672" height="114" alt="image" src="https://github.com/user-attachments/assets/ba402915-3340-4626-b4db-507e18cbe9d4" />

