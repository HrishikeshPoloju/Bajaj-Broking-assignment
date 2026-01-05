class InstrumentService {
    constructor() {
        this.instruments = [
            { symbol: 'AAPL', exchange: 'NASDAQ', instrumentType: 'EQUITY', lastTradedPrice: 150.00 },
            { symbol: 'GOOGL', exchange: 'NASDAQ', instrumentType: 'EQUITY', lastTradedPrice: 2800.00 },
            { symbol: 'TSLA', exchange: 'NASDAQ', instrumentType: 'EQUITY', lastTradedPrice: 700.00 },
            { symbol: 'AMZN', exchange: 'NASDAQ', instrumentType: 'EQUITY', lastTradedPrice: 3300.00 },
            { symbol: 'MSFT', exchange: 'NASDAQ', instrumentType: 'EQUITY', lastTradedPrice: 300.00 },
            { symbol: 'RELIANCE', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 2400.00 },
            { symbol: 'TATASTEEL', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 1200.00 }
        ];
    }

    getAllInstruments() {
        return this.instruments;
    }

    getInstrumentBySymbol(symbol) {
        return this.instruments.find(i => i.symbol === symbol);
    }
}

module.exports = new InstrumentService();
