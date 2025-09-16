import { parseCookies } from 'nookies';

export const getUserFromCookies = (): boolean => {
    const cookies = parseCookies();
    return !!cookies.token;
};
