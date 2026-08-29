/**
 * RFC 4648 Base32 implementation.
 * Base32 is defined over bytes, not JavaScript UTF-16 code units. TextEncoder
 * and TextDecoder therefore keep Chinese characters and emoji lossless.
 */
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Encode(content) {
    const bytes = new TextEncoder().encode(content);
    let buffer = 0;
    let bitCount = 0;
    let output = '';

    bytes.forEach((byte) => {
        buffer = (buffer << 8) | byte;
        bitCount += 8;
        while (bitCount >= 5) {
            output += BASE32_ALPHABET[(buffer >>> (bitCount - 5)) & 31];
            bitCount -= 5;
        }
    });

    if (bitCount > 0) output += BASE32_ALPHABET[(buffer << (5 - bitCount)) & 31];
    return output + '='.repeat((8 - output.length % 8) % 8);
}

function base32Decode(content) {
    const normalized = content.replace(/\s/g, '').toUpperCase();
    if (!/^(?:[A-Z2-7]{8})*(?:[A-Z2-7]{2}======|[A-Z2-7]{4}====|[A-Z2-7]{5}===|[A-Z2-7]{7}=)?$/.test(normalized)) {
        throw new Error('Base32 格式无效');
    }

    const input = normalized.replace(/=+$/, '');
    let buffer = 0;
    let bitCount = 0;
    const bytes = [];
    for (const char of input) {
        buffer = (buffer << 5) | BASE32_ALPHABET.indexOf(char);
        bitCount += 5;
        if (bitCount >= 8) {
            bytes.push((buffer >>> (bitCount - 8)) & 255);
            bitCount -= 8;
        }
    }
    return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(bytes));
}

const Base32A = new AlgorithmInterface();
Base32A.encode = base32Encode;
Base32A.decode = base32Decode;
