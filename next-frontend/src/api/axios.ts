import axios from "axios";

// Inlined at build time by Next.js. Must be referenced literally.
const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
    throw new Error(
        "NEXT_PUBLIC_API_URL is not defined. Add it to .env.local (see .env.example)."
    );
}

const api = axios.create({
    baseURL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
