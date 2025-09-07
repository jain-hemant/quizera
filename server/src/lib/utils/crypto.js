import bcrypt from "bcrypt";
import { SALT } from "../../config/config.js";

async function encrypt(textToEncrypt) {
    try {
        const encrypted = await bcrypt.hash(textToEncrypt, Number(SALT));
        if (!encrypted) throw new Error("Error While Encrypting Text");

        return encrypted;

    } catch (error) {
        throw error;
    }
}

async function decrypt(textToDecrypt, encryptedText) {
    try {
        const decrypted = await bcrypt.compare(textToDecrypt, encryptedText);
        return decrypted;
    } catch (error) {
        throw error;
    }
}

export default { encrypt, decrypt };

