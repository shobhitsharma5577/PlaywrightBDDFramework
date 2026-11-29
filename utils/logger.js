const winston = require('winston');
const moment = require('moment');
const fs = require('fs-extra');

// Ensure logs directory exists
fs.ensureDirSync('./logs');
fs.ensureDirSync('./screenshots');

// Create a custom timestamp format
const timestamp = () => moment().format('YYYY-MM-DD HH:mm:ss');

// Configure the logger
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp({ format: timestamp }),
        winston.format.printf(info => `${info.timestamp} ${info.level.toUpperCase()}: ${info.message}`)
    ),
    transports: [
        // Console output
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.timestamp({ format: timestamp }),
                winston.format.printf(info => `${info.timestamp} ${info.level}: ${info.message}`)
            )
        }),
        // File output - write to a new file each day
        new winston.transports.File({
            filename: `./logs/test-${moment().format('YYYY-MM-DD')}.log`,
            maxsize: 5242880, // 5MB
            maxFiles: 5
        })
    ]
});

module.exports = logger;