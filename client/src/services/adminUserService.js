import api from "./api";


// =====================================
// Récupérer tous les utilisateurs
// =====================================

export const getUsers = () => {

    return api.get("/admin/users");

};


// =====================================
// Récupérer un utilisateur par ID
// =====================================

export const getUserById = (id) => {

    return api.get(`/admin/users/${id}`);

};


// =====================================
// Modifier un utilisateur
// =====================================

export const updateUser = (id, data) => {

    return api.put(
        `/admin/users/${id}`,
        data
    );

};


// =====================================
// Supprimer un utilisateur
// =====================================

export const deleteUser = (id) => {

    return api.delete(
        `/admin/users/${id}`
    );

};