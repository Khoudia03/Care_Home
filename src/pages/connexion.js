import { login } from "../Services/userservices.js";

export function connexion() {

    setTimeout(() => {

        document.querySelector(".btn1").addEventListener("click", () => {
            location.hash = "#bienvenue";
        });

        document.querySelector(".compte").addEventListener("click", () => {
            location.hash = "#inscription";
        });

        document.querySelector(".btnC1").addEventListener("click", async () => {

            const email = document.querySelector(".input1").value.trim();
            const motDePasse = document.querySelector(".input2").value.trim();

            const utilisateur = await login(email, motDePasse);

            if (utilisateur) {
                location.hash = "#accueil";
            } else {
                alert("Email ou mot de passe incorrect. Si vous n'avez pas de compte, créez un compte");
            }

        });

    }, 0);

    return `
        <div id="connexion">

            <button class="btn1">Retour</button>

            <div class="c-connex">
                <div class="connex">
                    <h2 class="connection">Connexion</h2>
                    <p class="b-r">Bienvenue, de retour</p>
                    <h5 class="mail">Email</h5>
                    <input class="input1" type="text" placeholder="example@gmail.com">
                    <h5 class="passwd">Mot de passe</h5>
                    <input class="input2" type="text" placeholder=".......">
                    <h6 class="mp">Mot de passe oublié</h6>
                    <button class="btnC1">Se connecter</button>
                    <p class="p-c">Pas encore de compte</p>
                    <button class="compte">Créer un compte</button>
                </div>
            </div>

        </div>
    `;
}
