import { loadUsersByPage } from "../use-cases/load-users-by-page";



const state = {
    CurrentPage: 0,
    users: [],
}

const loadNextPage = async () => {
    const users = await loadUsersByPage(state.CurrentPage + 1);
    if (users.length === 0 ) return;

    state.CurrentPage += 1
    state.users = users; 
}

const loadPreviusPage = async() => {
    throw new Error("Not implemented");

}

// TODO: implementar
const onUserChanged = () => {
    throw new Error("Not implemented");

}

const reloadPage = async () => {
    throw new Error("Not implemented");

}

export default {
    loadNextPage,
    loadPreviusPage,
    onUserChanged,
    reloadPage,

    /**
     * 
     * @returns {Number}
     */
    getUsers: () => [...state.users],
    getCurrentPage: () => state.CurrentPage,
}