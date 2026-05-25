const BASE_URL = "http://localhost:8080/bank";

export const createAccount = async (accountNumber, accountHolder) => {
    const res = await fetch(
        `${BASE_URL}/create?accountNumber=${accountNumber}&accountHolder=${accountHolder}`,
        { method: "POST" }
    );
    return res.text();
};

export const deposit = async (accountNumber, amount) => {
    const res = await fetch(
        `${BASE_URL}/deposit?accountNumber=${accountNumber}&amount=${amount}`,
        { method: "POST" }
    );
    return res.text();
};

export const withdraw = async (accountNumber, amount) => {
    const res = await fetch(
        `${BASE_URL}/withdraw?accountNumber=${accountNumber}&amount=${amount}`,
        { method: "POST" }
    );
    return res.text();
};

export const getAccount = async (accountNumber) => {
    const res = await fetch(`${BASE_URL}/get?accountNumber=${accountNumber}`);
    return res.json();
};

export const removeAccount = async (accountNumber) => {
    const res = await fetch(
        `${BASE_URL}/remove?accountNumber=${accountNumber}`,
        { method: "DELETE" }
    );
    return res.text();
};
