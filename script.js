const bar = document.getElementById("bar");
const nav = document.getElementById("navbar");
const closebtn = document.getElementById("close");
var Mainimg = document.getElementById("main-img");
var smallimg = document.getElementsByClassName("small-img");
// Get image from URL
const params = new URLSearchParams(window.location.search);
const imgPath = params.get("img");

if(bar){
    bar.addEventListener('click',() => {
        nav.classList.add("active")
    })
}

if(closebtn){
    closebtn.addEventListener('click',() => {
        nav.classList.remove("active")
    })
}

// If clicked image exists, set it as main image
if (imgPath) {
    Mainimg.src = imgPath;
}
  // Select all product images
    document.querySelectorAll(".product img").forEach(img => {
        img.addEventListener("click", () => {
            // Get the image path
            let imagePath = img.getAttribute("src");
            // Send image path to sproduct.html through URL parameter
            window.location.href = "sproduct.html?img=" + encodeURIComponent(imagePath);
        });
    });

// Allow small image switching
for (let i = 0; i < smallimg.length; i++) {
    smallimg[i].onclick = function () {
        Mainimg.src = smallimg[i].src;
    }
}

    document.addEventListener('DOMContentLoaded', () => {
    // Get all remove icons
    const removeIcons = document.querySelectorAll('#cart .fa-times-circle');

    removeIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            // Find the parent row <tr> and remove it
            const row = this.closest('tr');
            if (row) row.remove();

            // (Optional) You can also update totals here if you're calculating dynamically
            // updateCartSummary(); // call your subtotal function if needed
        });
    });
});
