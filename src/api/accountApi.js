import api from "./axiosConfig";

export const getAccountsByUserId = (
    userId
) => {

    return api.get(
        `/account/getaccountsbyuserid/${userId}`
    );

};

export const createAccount = (
    data
) => {

    return api.post(
        "/account/createaccount",
        data
    );

};

export const getAccountById = (
    id
) => {

    return api.get(
        `/account/getaccountbyid/${id}`
    );

};