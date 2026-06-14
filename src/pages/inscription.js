import { createUser, emailExiste } from "../Services/userservices.js";

export function inscription() {

    setTimeout(() => {

        document.querySelector(".btn2").addEventListener("click", () => {
            location.hash = "#connexion";
        });

        document.querySelector(".btnC2").addEventListener("click", async () => {

            const nom = document.querySelector(".inputN").value.trim();
            const telephone = document.querySelector(".inputT").value.trim();
            const adresse = document.querySelector(".inputA").value.trim();
            const email = document.querySelector(".inputE").value.trim();
            const motDePasse = document.querySelector(".inputM").value.trim();
            const confirmation = document.querySelector(".inputCon").value.trim();

            if (!nom || !telephone || !adresse || !email || !motDePasse || !confirmation) {
                alert("Veuillez remplir tous les champs");
                return;
            }

            if (motDePasse !== confirmation) {
                alert("Les mots de passe ne correspondent pas");
                return;
            }

            if (await emailExiste(email)) {
                alert("Cet email existe déjà");
                return;
            }

            console.log("aze");
            

            await createUser({ nom, telephone, adresse, email, motDePasse });

            location.hash = "#accueil";

            console.log("rez");
            

        });

    }, 0);

    return `
        <div id="inscription">

            <button class="btn2">Retour</button>

            <div class="c-ins">
                <div class="ins">
                    <h2 class="connection">Créer un compte</h2>
                    <p class="b-r">Remplissez vos informations</p>
                    <h5 class="nom">Nom complet</h5>
                    <input class="inputN" type="text" placeholder="votre nom">
                     <h5 class="tel">Téléphone</h5>
                    <input class="inputT" type="number" placeholder="777059828">
                     <h5 class="adress">Adresse</h5>
                    <input class="inputA" type="text" placeholder="votre adresse">
                     <h5 class="email">Email</h5>
                    <input class="inputE" type="text" placeholder="example@gmail.com">
                    <h5 class="password">Mot de passe</h5>
                    <div class="con">
                      <input class="inputM" type="text" placeholder=".......">
                      <i class="fa-solid i1 fa-eye-slash fa-l" style="color: rgb(58, 151, 156);"></i>
                    </div>
                    <h5 class="passwdC">Confirmer le mot de passe</h5>
                     <div class="con">
                       <input class="inputCon" type="text" placeholder=".......">
                       <i class="fa-solid i1 fa-eye-slash fa-l" style="color: rgb(58, 151, 156);"></i>
                    </div>
                    <button class="btnC2">Créer mon compte</button>
                </div>
            </div>

        </div>
    `;
}
