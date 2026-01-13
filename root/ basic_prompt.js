function toCamelCase(str) {
    return str
        .split('')
        .map((char, index) => index % 2 === 0 ? char.toLowerCase() : char.toUpperCase())
        .join('');
}

console.log(toCamelCase('hello world')); // hElLo wOrLd