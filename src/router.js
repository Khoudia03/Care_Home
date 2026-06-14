import { bienvenue } from "./pages/bienvenue.js";
import { connexion } from "./pages/connexion.js";
import { inscription } from "./pages/inscription.js";
import { accueil } from "./pages/accueil.js";
import { consultation } from "./pages/consultation.js";
// import { pharmacie } from "./pages/pharmacie.js";

const routes = {
    "#bienvenue": bienvenue,
    "#connexion": connexion,
    "#inscription": inscription,
    "#accueil": accueil,
    "#consultation": consultation,
    // "#pharmacie": pharmacie
};


export function router() {

    const app = document.querySelector("#app");

    const hash = location.hash || "#bienvenue";

    const page = routes[hash];

    if (page) {
        app.innerHTML = page();
    } else {
        app.innerHTML = "<h1>404</h1>";
    }
}
