export const getToken = () =>
localStorage.getItem("token");

export const getRole = () =>
localStorage.getItem("role");

export const getUserId = () =>
localStorage.getItem("userId");

export const getAccountId = () =>
localStorage.getItem("accountId");

export const isAuthenticated = () => {

const token = getToken();

return token !== null;

};

export const logout = () => {

localStorage.clear();

window.location.href="/";

};