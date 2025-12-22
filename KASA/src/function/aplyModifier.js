/**
 *
 * @param {String} className
 * @param {Array<String>} modifiers
 * @returns {String}
 */
function aplymodifier(className = '', modifiers = []) {
    return modifiers.map((modifier) => `${className}--${modifier}`).join(' ');
}

export default aplymodifier;
