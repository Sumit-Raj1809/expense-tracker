import { apiRequest } from "./api";

export function fetchExpenses() {
    return apiRequest("/expenses");
}

export function createExpense(expense) {
    return apiRequest("/expenses", {
        method: "POST",
        body: JSON.stringify(expense)
    });
}

export function modifyExpense(id, expense) {
    return apiRequest(`/expenses/${id}`, {
        method: "PATCH",
        body: JSON.stringify(expense)
    });
}

export function removeExpense(id) {
    return apiRequest(`/expenses/${id}`, {
        method: "DELETE"
    });
}