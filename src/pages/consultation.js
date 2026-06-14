export function consultation() {

    setTimeout(() => {
        const navAccueil = document.querySelectorAll(".mamy")[0];
        if (navAccueil) {
            navAccueil.addEventListener("click", () => {
                location.hash = "#accueil";
            });
        }


        const navPharmacie = document.querySelectorAll(".mamy")[2];
        if(navPharmacie){
            navPharmacie.addEventListener("click", () => {
                location.hash = "#pharmacie";
            })
        }
    }, 0);
    

    return `
        <div id="consultation">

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

            <main class="fondconsultation">
                <h2 class="cons">Consultation</h2>
                <p class="pc">Choisissez le type <br> de consultation</p>

                <div class="enligne">
                    <div class="ligne1a"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Consultation en ligne</h2>
                        <p class="video">Par visioconférence <br> avec le médecin</p>
                        <h2 class="cinq">5 000 FCFA</h2>
                    </div>
                </div>

                <div class="enligne">
                    <div class="ligne2a"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Consultation à domicile</h2>
                        <p class="video">Le médecin se déplace <br> chez vous</p>
                        <h2 class="cinq">15 000 FCFA</h2>
                    </div>
                </div>

                <div class="qualite"><p>Des soins de qualités, <br> où que vous soyez</p></div>

                <h3 class="med">Nos médecins disponibles</h3>

                <div class="doctors">
                    <div class="docndiaye"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Ndiaye</h2>
                        <p class="video">Médecin généraliste</p>
                        <p class="video">4.9 (124 avis)</p>
                        <h2 class="prix">5 000 FCFA</h2>
                    </div>
                </div>

                <div class="doctors">
                    <div class="docfall"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Fall</h2>
                        <p class="video">Cardiologue</p>
                        <p class="video">4.8 (98 avis)</p>
                        <h2 class="prix">8 000 FCFA</h2>
                    </div>
                </div>

                 <div class="doctors">
                    <div class="docdiop"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Diop</h2>
                        <p class="video">Pédiatre</p>
                        <p class="video">4.7 (74 avis)</p>
                        <h2 class="prix">5 000 FCFA</h2>
                    </div>
                </div>

                <div class="doctors">
                    <div class="docsarr"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Sarr</h2>
                        <p class="video">Dentiste</p>
                        <p class="video">4.6 (71 avis)</p>
                        <h2 class="prix">10 000 FCFA</h2>
                    </div>
                </div>

                <div class="doctors">
                    <div class="doccisse"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Cissé</h2>
                        <p class="video">Ophtalmalogue</p>
                        <p class="video">4.6 (81 avis)</p>
                        <h2 class="prix">15 000 FCFA</h2>
                    </div>
                </div>

                <div class="doctors">
                    <div class="docfaye"></div>
                    <div class="ligne1b">
                        <h2 class="ligne1aa">Dr Faye</h2>
                        <p class="video">ORL</p>
                        <p class="video">4.1 (61 avis)</p>
                        <h2 class="prix">15 000 FCFA</h2>
                    </div>
                </div>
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