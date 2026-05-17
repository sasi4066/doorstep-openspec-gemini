/**
 * Security utility for PIN hashing using PBKDF2 (Web Crypto API).
 * No external dependencies required.
 */

const ITERATIONS = 100000;
const HASH_ALGO = 'SHA-256';

/**
 * Generates a random 16-byte salt as a base64 string.
 */
export function generateSalt() {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...salt));
}

/**
 * Hashes a PIN using PBKDF2 with the provided salt.
 * @param {string} pin - The numeric PIN.
 * @param {string} saltBase64 - The salt in base64 format.
 * @returns {Promise<string>} - The resulting hash in base64 format.
 */
export async function hashPIN(pin, saltBase64) {
  const encoder = new TextEncoder();
  const salt = new Uint8Array(atob(saltBase64).split('').map(c => c.charCodeAt(0)));
  const pinData = encoder.encode(pin);

  const baseKey = await crypto.subtle.importKey(
    'raw',
    pinData,
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  );

  const hashBuffer = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: ITERATIONS,
      hash: HASH_ALGO
    },
    baseKey,
    256
  );

  return btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));
}

/**
 * Verifies if an input PIN matches a stored hash and salt.
 * @param {string} pin - The input PIN.
 * @param {string} storedHash - The stored hash in base64.
 * @param {string} salt - The stored salt in base64.
 * @returns {Promise<boolean>}
 */
export async function verifyPIN(pin, storedHash, salt) {
  const hash = await hashPIN(pin, salt);
  return hash === storedHash;
}
