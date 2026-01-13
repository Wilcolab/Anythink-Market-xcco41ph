/**
 * Converts a given input string into kebab-case format.
 * Handles spaces, underscores, camelCase, PascalCase, and mixed casing.
 * 
 * @param {string} input - The input string to convert
 * @returns {string} - The kebab-case formatted string
 * @throws {Error} - If input is null, undefined, or not a string
 */
function toKebabCase(input) {
    // Input validation
    if (input === null || input === undefined) {
        throw new Error('Input cannot be null or undefined');
    }
    
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
    
    if (input.trim().length === 0) {
        throw new Error('Input cannot be an empty or whitespace-only string');
    }

    return (
        input
            // Insert a hyphen before uppercase letters that follow lowercase letters (camelCase/PascalCase)
            .replace(/([a-z])([A-Z])/g, '$1-$2')
            // Insert a hyphen before uppercase letters that are followed by lowercase letters
            .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
            // Replace spaces and underscores with hyphens
            .replace(/[\s_]+/g, '-')
            // Convert all characters to lowercase
            .toLowerCase()
            // Remove any leading or trailing hyphens
            .replace(/^-+|-+$/g, '')
            // Replace multiple consecutive hyphens with a single hyphen
            .replace(/-+/g, '-')
    );
}

// Example usage and test cases
console.log('Test Cases:');
console.log('toKebabCase("HelloWorld"):', toKebabCase('HelloWorld')); // Output: hello-world
console.log('toKebabCase("hello_world"):', toKebabCase('hello_world')); // Output: hello-world
console.log('toKebabCase("Hello world JS"):', toKebabCase('Hello world JS')); // Output: hello-world-js
console.log('toKebabCase("camelCaseString"):', toKebabCase('camelCaseString')); // Output: camel-case-string
console.log('toKebabCase("PascalCaseString"):', toKebabCase('PascalCaseString')); // Output: pascal-case-string
console.log('toKebabCase("some_mixed Case_text"):', toKebabCase('some_mixed Case_text')); // Output: some-mixed-case-text