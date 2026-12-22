const validator = require('validator');
const config = require('config');

const ContainsUrl = (value) => {
    if (typeof value !== 'string') {
        return false;
    }

    return value
        .trim()
        .split(/\s+/)
        .some((part) => validator.isURL(part, config.validUrl.options));
};

module.exports = ContainsUrl;
