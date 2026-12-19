const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:9000/api";

export async function apiRequest(path, options = {}) {

    const token = sessionStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers
    });

    const data = await response.json();

    if (!response.ok) {

        if (response.status === 401 && token &&
            !path.startsWith("/auth/")) {

            window.dispatchEvent(
                new Event("session-expired")
            );
        }

        throw new Error(data.message || "Request failed");
    }

    return data;
}