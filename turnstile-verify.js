/**
 * Buildora - Cloudflare Turnstile Backend Verification Module
 * Validates incoming client Turnstile tokens against Cloudflare API
 */

const CLOUDFLARE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || '0x4AAAAAAEksgJlu3s_mhZgBw3eFWxGyFOw';

async function verifyTurnstileToken(token, remoteIp = null) {
    if (!token) {
        return { success: false, message: 'Missing token' };
    }

    try {
        const formData = new URLSearchParams();
        formData.append('secret', CLOUDFLARE_SECRET_KEY);
        formData.append('response', token);
        if (remoteIp) formData.append('remoteip', remoteIp);

        const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: formData,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        const outcome = await result.json();
        return outcome;
    } catch (err) {
        console.error('Turnstile verification error:', err);
        return { success: false, error: err.message };
    }
}

module.exports = {
    verifyTurnstileToken,
    CLOUDFLARE_SECRET_KEY
};
