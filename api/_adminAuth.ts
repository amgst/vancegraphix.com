// Checks that a request comes from a signed-in admin account.
// The browser sends the Firebase ID token as "Authorization: Bearer <token>".
// Google's Identity Toolkit confirms the token and returns the account's email.

const DEFAULT_ADMIN_EMAILS = ['ahmed@vancegraphix.com.au', 'info@vancegraphix.com.au'];

const adminEmails = (): string[] => {
    const fromEnv = (process.env.ADMIN_EMAILS || '')
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);
    return fromEnv.length ? fromEnv : DEFAULT_ADMIN_EMAILS;
};

export const isAdminRequest = async (req: any): Promise<boolean> => {
    const header = req.headers?.authorization || req.headers?.Authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(String(header));
    const apiKey = process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY;
    if (!match || !apiKey) return false;

    try {
        const response = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken: match[1] }),
            }
        );
        if (!response.ok) return false;
        const data = await response.json();
        const email = String(data?.users?.[0]?.email || '').toLowerCase();
        return Boolean(email) && adminEmails().includes(email);
    } catch {
        return false;
    }
};
