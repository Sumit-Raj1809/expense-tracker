import { apiRequest } from "./api";

export function fetchBudget() {
    return apiRequest("/budget");
}

export function modifyBudget(amount) {
    return apiRequest("/budget", {
        method: "PATCH",
        body: JSON.stringify({ amount })
    });
}