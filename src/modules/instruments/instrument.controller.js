const instrumentService = require('./instrument.service');

class InstrumentController {
    /**
     * Get all instruments
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     * @param {import('express').NextFunction} next 
     */
    getInstruments(req, res, next) {
        try {
            const instruments = instrumentService.getAllInstruments();
            res.status(200).json(instruments);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new InstrumentController();
