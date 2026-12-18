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

export const loginUser = (credentials, rememberMe) => async (dispatch) => {
    const response = await api.post('/login', credentials);
    const { token, ...user } = response.data;

    dispatch(setUser(user));
    api.defaults.headers.common.Authorization = token;

    if(rememberMe) {
        localStorage.setItem('token', token);
    }

    return user;
};

export const logoutUser =() => (dispatch) => {
    dispatch(setUser({}));
    localStorage.removeItem('token');
    delete api.defaults.headers.common.Authorization;
};

export const verifyToken = () => async (dispatch) => {
    const savedToken = localStorage.getItem('token');
    if(!savedToken) return;

    api.defaults.headers.common.Authorization = savedToken;

    try {
        const response = await api.get('/verify');
        const { token, ...user } = response.data;
        const newToken = token || savedToken;

        dispatch(setUser(user));
        localStorage.setItem('token', newToken);
        api.defaults.headers.common.Authorization = newToken;
    } catch (error) {
        const status = error.response?.status;
        if(status === 401 || status === 403) {
            localStorage.removeItem('token');
            delete api.defaults.headers.common.Authorization;
        }
         }
};