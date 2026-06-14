import { getCurrentUser } from "../Services/userservices.js";

export function accueil() {

    const user = getCurrentUser();
    const nom = user ? user.nom : "Invité";

    
    setTimeout(() => {
        document.querySelector(".mamy").addEventListener("click", () => {
            location.hash = "#accueil";
        });

        const navConsultation = document.querySelectorAll(".mamy")[1];
        if (navConsultation) {
            navConsultation.addEventListener("click", () => {
                location.hash = "#consultation";
            });
        }

        const navPharmacie = document.querySelectorAll(".mamy")[2];
        if(navPharmacie){
            navPharmacie.addEventListener("click", () => {
                location.hash = "#pharmacie";
            });
        }
    }, 0);


    return `
        <div id="accueil">
            <nav>
                <div class="mamy">
                    <i class="fa-solid fa-house fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Accueil</div>
                </div>

                <div class="mamy">
                    <i class="fa-solid fa-stethoscope fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Consultation</div>
                </div>

                <div class="mamy">
                    <i class="fa-solid fa-briefcase-medical fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Pharmacie</div>
                </div>

                <div class="mamy">
                    <i class="fa-solid fa-file-medical fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Ordonnances</div>
                </div>

                <div class="mamy">
                    <i class="fa-solid fa-bell fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Urgence</div>
                </div>

                <div>
                    <i class="fa-solid fa-user fa-xl" style="color: rgb(58, 151, 156);"></i>
                    <div>Profil</div>
                </div>

            </nav>

            <main class="fondAcc">
                <h1 class="h">Bonjour, ${nom}</h1>
                <p class="b">Bienvenue sur CareHome, votre solution de santé à domicile. <br>
                   Consultez un médecin en ligne, demandez une visite à <br>
                   domicile en cas d'urgence et commandez vos médicaments <br>
                   auprès des pharmacies les plus proches, le tout sans quitter <br>
                   votre maison.
                </p>
                <h2 class="propo">A propos de nous</h2>
                <p class="pp">CareHome facilite l'accès aux soins en mettant les patients <br>
                   en relation avec des médecins et des pharmacies, pour une <br>
                   prise en charge rapide et sécurisée à domicile. 🏥💙
                </p>
            </main>

            <footer>
                <div class="foot1">
                    <div class="foot1a">Contact</div>
                    <div class="foot1b">33 380 33 33</div>
                </div>

                <div>
                    <i class="fa-brands fa-facebook fa-2xl" style="color: rgb(58, 151, 156);"></i>
                    <i class="fa-brands fa-square-instagram fa-2xl" style="color: rgb(58, 151, 156);"></i>
                    <i class="fa-brands fa-square-snapchat fa-2xl" style="color: rgb(58, 151, 156);"></i>
                    <i class="fa-brands fa-twitter fa-2xl" style="color: rgb(58, 151, 156);"></i>
                </div>
            </footer>
        </div>
    `;
}