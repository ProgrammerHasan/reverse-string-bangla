function reverseStringBangla(text) {
    if (typeof text !== 'string') {
        throw new TypeError('Input must be a string');
    }
    return text.split('').reverse().join('');
}

module.exports = reverseStringBangla;
