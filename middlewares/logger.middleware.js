const morgan = require("morgan");

const logger = morgan(":method :url :status :response-time ms - :date[iso]");

module.exports = logger;