/**
 * Converts a given string to camelCase format.
 *
 * @param {string} str - The input string to be converted.
 * @throws {Error} Throws an error if the input is not a string.
 * @returns {string} The camelCase version of the input string. 
 *                   Returns an empty string if the input is empty or contains only separators.
 *
 * @example
 * toCamelCase("hello world"); // returns "helloWorld"
 * toCamelCase("convert_to_camel-case"); // returns "convertToCamelCase"
 * toCamelCase(""); // returns ""
 * toCamelCase("   "); // returns ""
 * 
 * @example
 * try {
 *     toCamelCase(123);
 * } catch (error) {
 *     console.error(error.message); // "Expected a string, but received number: 123"
 * }
 */

/**
 * Converts a given string to dot.case format.
 *
 * @param {string} str - The input string to be converted.
 * @throws {Error} Throws an error if the input is not a string.
 * @returns {string} The dot.case version of the input string. 
 *                   Returns an empty string if the input is empty or contains only separators.
 *
 * @example
 * toDotCase("hello world"); // returns "hello.world"
 * toDotCase("convert_to_dot-case"); // returns "convert.to.dot.case"
 * toDotCase(""); // returns ""
 * toDotCase("   "); // returns ""
 * 
 * @example
 * try {
 *     toDotCase(123);
 * } catch (error) {
 *     console.error(error.message); // "Expected a string, but received number: 123"
 * }
 */
function toCamelCase(str) {
    // Error handling for non-string inputs
    if (typeof str !== 'string') {
        throw new Error(`Expected a string, but received ${typeof str}: ${str}`);
    }

    // Handle empty strings or strings with only separators
    const trimmed = str.trim();
    if (!trimmed || /^[\s\-_]+$/.test(trimmed)) {
        return '';
    }

    // Split by spaces, hyphens, and underscores
    const words = trimmed.split(/[\s\-_]+/).filter(word => word.length > 0);

    // Convert to camelCase
    return words
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

// Test cases
console.log(toCamelCase("hello world"));              // "helloWorld"
console.log(toCamelCase("convert_to_camel-case"));    // "convertToCamelCase"
console.log(toCamelCase(""));                         // ""
console.log(toCamelCase("   "));                      // ""

try {
    console.log(toCamelCase(123));
} catch (error) {
    console.error(error.message);
}
function toDotCase(str) {
    // Error handling for non-string inputs
    if (typeof str !== 'string') {
        throw new Error(`Expected a string, but received ${typeof str}: ${str}`);
    }

    // Handle empty strings or strings with only separators
    const trimmed = str.trim();
    if (!trimmed || /^[\s\-_]+$/.test(trimmed)) {
        return '';
    }

    // Split by spaces, hyphens, and underscores
    const words = trimmed.split(/[\s\-_]+/).filter(word => word.length > 0);

    // Convert to dot.case
    return words.map(word => word.toLowerCase()).join('.');
}

// Test cases
console.log(toDotCase("hello world"));              // "hello.world"
console.log(toDotCase("convert_to_dot-case"));      // "convert.to.dot.case"
console.log(toDotCase(""));                          // ""
console.log(toDotCase("   "));                       // ""

try {
    console.log(toDotCase(123));
} catch (error) {
    console.error(error.message);
}
