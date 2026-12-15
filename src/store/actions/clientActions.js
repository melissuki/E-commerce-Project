import api from '../../api/api';

export const SET_USER = 'client/SET_USER';
export const SET_ROLES = 'client/SET_ROLES';
export const SET_THEME = 'client/SET_THEME';
export const SET_LANGUAGE = 'client/SET_LANGUAGE';

export const setUser = (user) => ({ type: SET_USER, payload: user});
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles});
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme});
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language});

export const fetchRolesIfNeeded = () => async (dispatchEvent, getState) => {
    const { roles } = getState().client;
    if(roles.length > 0) return;

    const response = await api.get('/roles');
    dispatchEvent(setRoles(response.data));
}