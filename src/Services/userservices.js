const API_URL = "http://localhost:3000/";

// Stocke l'utilisateur connecté en mémoire (durée de vie de la session courante)
let currentUser = null;

export function getCurrentUser() {
    return currentUser;
}

export function setCurrentUser(user) {
    currentUser = user;
}

export async function login(email, motDePasse) {

    const res = await fetch(
        `${API_URL}users?email=${encodeURIComponent(email)}&motDePasse=${encodeURIComponent(motDePasse)}`
    );
    const users = await res.json();
console.log(users);

    if (users.length) {
        currentUser = users[0];
        return currentUser;
    }

    return null;
}

export async function emailExiste(email) {
    const res = await fetch(`${API_URL}users?email=${encodeURIComponent(email)}`);
    const users = await res.json();
    return users.length > 0;
}

export async function createUser(user) {

    const nouvelUtilisateur = {
        ...user,
        id: Date.now()
    };

    const res = await fetch(`${API_URL}users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nouvelUtilisateur)
    });

    const created = await res.json();
    currentUser = created;
    return created;
}