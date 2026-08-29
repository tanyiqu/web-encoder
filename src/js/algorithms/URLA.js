/** URL encoding algorithms. */
const URLA = new AlgorithmInterface();
URLA.encode = (content) => encodeURIComponent(content);
URLA.decode = (content) => decodeURIComponent(content);

/** Encode every UTF-8 byte as %XX, including otherwise unescaped characters. */
function encodeAllUrlCharacters(content) {
    return Array.from(new TextEncoder().encode(content), (byte) =>
        `%${byte.toString(16).toUpperCase().padStart(2, '0')}`
    ).join('');
}

const URLALLA = new AlgorithmInterface();
URLALLA.encode = encodeAllUrlCharacters;
URLALLA.decode = (content) => decodeURIComponent(content);
