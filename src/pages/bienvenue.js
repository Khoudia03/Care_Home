export function bienvenue() {

    setTimeout(() => {
        document.querySelector(".but button")
            .addEventListener("click", () => {
                location.hash = "#connexion";
            });
    }, 0);
    

    return `
        <div id="bienvenue">
            <div class="con-logo"><div class="logo"></div></div>
            <h1><span class="care">Care</span><span class="home">Home</span></h1>
            <h4>Votre santé, <br> notre propriété</h4>
            <p class="p1">Consultez un médecin en ligne, demandez <br>
               une visite à domicile et commandez <br>
               vos médicaments en toute simplicité.</p>

            <div class="g-div">

                <div class="div1">
                    <div class="div11"><i class="fa-solid fa-video fa-2xl" style="color: rgb(58, 151, 156);"></i></div>
                    <div>
                        <h4>Consultez</h4>
                        <p>un médecin <br> en ligne</p>
                    </div>
                </div>

                <div class="div2">
                    <div class="div22"><i class="fa-solid fa-house-medical fa-2xl" style="color: rgb(58, 151, 156);"></i></div>
                    <div>
                        <h4>Demandez</h4>
                        <p>une visite <br> à domicile</p>
                    </div>
                </div>

                <div class="div3">
                    <div class="div33"><i class="fa-solid fa-briefcase-medical fa-2xl" style="color: rgb(58, 151, 156);"></i></div>
                    <div>
                        <h4>Commandez</h4>
                        <p>vos médicaments <br> facilement</p>
                    </div>
                </div>
            </div>

            <div class="but"><button>Commancez --></button></div>
        </div>
    `;
}