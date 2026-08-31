import { useEffect, useState } from "react";

import {
    FaTrash,
    FaUser,
    FaEdit,
    FaTimes,
    FaSave
} from "react-icons/fa";

import {
    getUsers,
    updateUser,
    deleteUser as removeUser
} from "../services/adminUserService";

import "../styles/users.css";


function Users() {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [editingUser, setEditingUser] = useState(null);

    const [saving, setSaving] = useState(false);


    // =====================================
    // Charger les utilisateurs
    // =====================================

    useEffect(() => {

        loadUsers();

    }, []);


    const loadUsers = async () => {

        try {

            const response = await getUsers();

            setUsers(response.data);

        } catch (error) {

            console.log(
                "Erreur récupération utilisateurs",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // Supprimer un utilisateur
    // =====================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Voulez-vous supprimer cet utilisateur ?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await removeUser(id);

            setUsers(
                users.filter(
                    user => user.id !== id
                )
            );

        } catch (error) {

            console.log(
                "Erreur suppression utilisateur",
                error
            );

            alert(
                "Impossible de supprimer cet utilisateur."
            );

        }

    };


    // =====================================
    // Ouvrir modification
    // =====================================

    const handleEdit = (user) => {

        setEditingUser({
            ...user
        });

    };


    // =====================================
    // Fermer modification
    // =====================================

    const handleCancelEdit = () => {

        setEditingUser(null);

    };


    // =====================================
    // Modifier les champs
    // =====================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setEditingUser({
            ...editingUser,
            [name]: value
        });

    };


    // =====================================
    // Effacer un champ
    // =====================================

    const clearField = (fieldName) => {

        setEditingUser({
            ...editingUser,
            [fieldName]: ""
        });

    };


    // =====================================
    // Enregistrer modification
    // =====================================

    const handleUpdate = async (e) => {

        e.preventDefault();

        if (!editingUser) {
            return;
        }

        setSaving(true);

        try {

            await updateUser(
                editingUser.id,
                {
                    nom: editingUser.nom,
                    prenom: editingUser.prenom,
                    email: editingUser.email,
                    telephone: editingUser.telephone,
                    role: editingUser.role
                }
            );


            // Mettre à jour directement le tableau

            setUsers(
                users.map(user =>
                    user.id === editingUser.id
                        ? editingUser
                        : user
                )
            );


            setEditingUser(null);

            alert(
                "Utilisateur modifié avec succès."
            );

        } catch (error) {

            console.error(
                "Erreur modification utilisateur",
                error
            );

            alert(
                error.response?.data?.message ||
                "Impossible de modifier l'utilisateur."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================
    // Chargement
    // =====================================

    if (loading) {

        return (
            <h2>
                Chargement...
            </h2>
        );

    }


    // =====================================
    // Interface
    // =====================================

    return (

        <div className="admin-users">

            <h1>

                <FaUser />

                Gestion des utilisateurs

            </h1>


            {/* =====================================
                FORMULAIRE DE MODIFICATION
            ===================================== */}

            {editingUser && (

                <div className="edit-user-form">

                    <div className="edit-user-header">

                        <h2>
                            Modifier l'utilisateur
                        </h2>

                        {/* Cette croix ferme le formulaire.
                            Elle reste comme avant. */}

                        <button
                            type="button"
                            onClick={handleCancelEdit}
                        >
                            <FaTimes />
                        </button>

                    </div>


                    <form onSubmit={handleUpdate}>


                        {/* =====================================
                            NOM
                        ===================================== */}

                        <div className="form-group">

                            <label>
                                Nom
                            </label>

                            <div className="users-input-wrapper">

                                <input
                                    type="text"
                                    name="nom"
                                    value={editingUser.nom || ""}
                                    onChange={handleChange}
                                    required
                                />

                                {editingUser.nom && (

                                    <button
                                        type="button"
                                        className="users-clear-btn"
                                        onClick={() =>
                                            clearField("nom")
                                        }
                                        aria-label="Effacer le nom"
                                    >
                                        ×
                                    </button>

                                )}

                            </div>

                        </div>


                        {/* =====================================
                            PRÉNOM
                        ===================================== */}

                        <div className="form-group">

                            <label>
                                Prénom
                            </label>

                            <div className="users-input-wrapper">

                                <input
                                    type="text"
                                    name="prenom"
                                    value={editingUser.prenom || ""}
                                    onChange={handleChange}
                                    required
                                />

                                {editingUser.prenom && (

                                    <button
                                        type="button"
                                        className="users-clear-btn"
                                        onClick={() =>
                                            clearField("prenom")
                                        }
                                        aria-label="Effacer le prénom"
                                    >
                                        ×
                                    </button>

                                )}

                            </div>

                        </div>


                        {/* =====================================
                            EMAIL
                        ===================================== */}

                        <div className="form-group">

                            <label>
                                Email
                            </label>

                            <div className="users-input-wrapper">

                                <input
                                    type="email"
                                    name="email"
                                    value={editingUser.email || ""}
                                    onChange={handleChange}
                                    required
                                />

                                {editingUser.email && (

                                    <button
                                        type="button"
                                        className="users-clear-btn"
                                        onClick={() =>
                                            clearField("email")
                                        }
                                        aria-label="Effacer l'email"
                                    >
                                        ×
                                    </button>

                                )}

                            </div>

                        </div>


                        {/* =====================================
                            TÉLÉPHONE
                        ===================================== */}

                        <div className="form-group">

                            <label>
                                Téléphone
                            </label>

                            <div className="users-input-wrapper">

                                <input
                                    type="text"
                                    name="telephone"
                                    value={editingUser.telephone || ""}
                                    onChange={handleChange}
                                />

                                {editingUser.telephone && (

                                    <button
                                        type="button"
                                        className="users-clear-btn"
                                        onClick={() =>
                                            clearField("telephone")
                                        }
                                        aria-label="Effacer le téléphone"
                                    >
                                        ×
                                    </button>

                                )}

                            </div>

                        </div>


                        {/* =====================================
                            RÔLE
                        ===================================== */}

                        <div className="form-group">

                            <label>
                                Rôle
                            </label>

                            <select
                                name="role"
                                value={editingUser.role || "user"}
                                onChange={handleChange}
                                required
                            >

                                <option value="user">
                                    Utilisateur
                                </option>

                                <option value="admin">
                                    Administrateur
                                </option>

                            </select>

                        </div>


                        {/* =====================================
                            ACTIONS
                        ===================================== */}

                        <div className="edit-user-actions">

                            <button
                                type="button"
                                onClick={handleCancelEdit}
                            >
                                <FaTimes />

                                Annuler

                            </button>


                            <button
                                type="submit"
                                disabled={saving}
                            >

                                <FaSave />

                                {saving
                                    ? "Enregistrement..."
                                    : "Enregistrer"
                                }

                            </button>

                        </div>


                    </form>

                </div>

            )}


            {/* =====================================
                TABLEAU UTILISATEURS
            ===================================== */}

            <table>

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Nom</th>

                        <th>Prénom</th>

                        <th>Email</th>

                        <th>Téléphone</th>

                        <th>Rôle</th>

                        <th>Action</th>

                    </tr>

                </thead>


                <tbody>

                    {users.length > 0 ? (

                        users.map((user) => (

                            <tr key={user.id}>

                                <td>
                                    {user.id}
                                </td>

                                <td>
                                    {user.nom}
                                </td>

                                <td>
                                    {user.prenom}
                                </td>

                                <td>
                                    {user.email}
                                </td>

                                <td>
                                    {user.telephone || "-"}
                                </td>

                                <td>
                                    {user.role}
                                </td>

                                <td>

                                    <div className="user-actions">

                                        {/* Modifier */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEdit(user)
                                            }
                                            title="Modifier"
                                        >

                                            <FaEdit />

                                        </button>


                                        {/* Supprimer */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(user.id)
                                            }
                                            title="Supprimer"
                                        >

                                            <FaTrash />

                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="7">

                                Aucun utilisateur

                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>

    );

}


export default Users;

