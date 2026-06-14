export function pharmacie() {

    setTimeout(() => {
        
        const navAccueil = document.querySelectorAll(".mamy")[0];
        if(navAccueil){
            navAccueil.addEventListener('click', () => {
                location.hash = "#accueil";
            })
        }

        const navConsultation = document.querySelectorAll(".mamy")[1];
        if (navConsultation) {
           navConsultation.addEventListener("click", () => {
            location.hash = "#consultation";
           })
        }
    }, 0);


    return `

        
    <div id="Pharmacie">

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


      <main class="mainphar">
           <h2 style="text-align: center; margin-top: 10px;">Pharmacies proches</h2>

          <div class="div">

              <i class="fa-solid i fa-magnifying-glass fa-xl" style="color: rgb(87, 95, 96);"></i>
              <input  class="recherche" type="text" placeholder="recherche une pharmacie">
          </div>

          <div class="guigon">

              <div class="guigonA">
                  <div class="guig"> <h3 class="gui">Pharmacie Guigon</h3> </div>
                  <p class="gui1">Distance : 1 km</p>
                  <div class="gui2">Ouverte</div>
              </div>

              <div class="guigonB">
                  <button>Commander</button>
              </div>
          </div>

          <div class="guigon">

              <div class="guigonA">
                  <div class="guig"> <h3 class="gui">Pharmacie du Point E</h3> </div>
                  <p class="gui1">Distance : 2 km</p>
                  <div class="gui2">Ouverte</div>
              </div>

              <div class="guigonB">
                  <button>Commander</button>
              </div>
          </div>

           <div class="guigon">

          <div class="guigonA">
                  <div class="guig"> <h3 class="gui">Pharmacie des Mamelles</h3> </div>
                  <p class="gui1">Distance : 3 km</p>
                  <div class="gui2">Ouverte</div>
              </div>

              <div class="guigonB">
                  <button>Commander</button>
              </div>
          </div>

           <div class="guigon">

          <div class="guigonA">
                  <div class="guig"> <h3 class="gui">Pharmacie Cité Avion</h3> </div>
                  <p class="gui1">Distance : 3.5 km</p>
                  <div class="gui2">Ouverte</div>
              </div>

              <div class="guigonB">
                  <button>Commander</button>
              </div>
          </div>

           <div class="guigon">

          <div class="guigonA">
                  <div class="guig"> <h3 class="gui">Pharmacie Mermoz</h3> </div>
                  <p class="gui1">Distance : 1.5 km</p>
                  <div class="gui2">Ouverte</div>
              </div>

              <div class="guigonB">
                  <button>Commander</button>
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


    `
}