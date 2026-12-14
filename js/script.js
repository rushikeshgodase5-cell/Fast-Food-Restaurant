var heroSlider = document.getElementById("heroSlider");

if (heroSlider) {
    new bootstrap.Carousel(heroSlider, {
        interval: 4000,
        ride: "carousel",
        pause: false,
        wrap: true
    });
}
// MENU FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {

    button.addEventListener("click", function(){

        filterButtons.forEach(btn=>{
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const filter = this.dataset.filter;

        menuItems.forEach(item=>{

            if(filter==="all" || item.dataset.category===filter){

                item.style.display="block";

            }else{

                item.style.display="none";

            }

        });

    });

});