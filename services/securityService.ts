/**
 * Hashes a PIN using the SHA-256 algorithm.
 * @param pin The PIN string to hash.
 * @returns A promise that resolves to the hex string of the hash.
 */
export const hashPin = async (pin: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(pin);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

/**
 * Verifies a PIN against a stored SHA-256 hash.
 * @param pin The PIN string to verify.
 * @param hash The stored hash to compare against.
 * @returns A promise that resolves to true if the PIN is correct, false otherwise.
 */
export const verifyPin = async (pin: string, hash: string): Promise<boolean> => {
    const newHash = await hashPin(pin);
    return newHash === hash;
};
