 const mobilelinks = document.querySelectorAll(".mobile-nav a");
 console.log(mobilelinks)

function toggleMenu() {
    document.getElementById("mobileNav").classList.toggle("active")
}

mobilelinks.forEach((link) => {
    link.addEventListener("click", () => {
        document.getElementById("mobileNav").classList.remove("active")
    })
})