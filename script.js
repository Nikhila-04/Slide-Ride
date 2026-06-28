let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const wishlistCount = document.getElementById("wishlistCount");

updateWishlistCount();

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}
const cars = [
{
    name: "Lamborghini Aventador",
    preview: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2pinffYM3V2QiVSf7yVoJrJIUUtN0FsRbaW31XE9klA&s=10",
    images: [
        "https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/facelift_2019/model_detail/aventador/svj_roadster/2021/03_22/aventador_svj_r_overview1_m.jpg                        ",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmg5NJEGFEARBWhCeJXFzdqGV7eTi_mdRNFJjb7pUPAg&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTdVZEIqIePPNwQ5v0Ev7oAYYQii9W0I6mPLy5DYr9BQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdpE06KN64Rb8klpEM140xJ2NSZefTeuxCOmJtI_Q8yA&s=10"
    ]
},
{
    name: "Ferrari SF90",
    preview: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3XES5uYIFvDfvYpBo70Luca-rOuFXi4WAE1_2mvXR_w&s=10",
    images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2U-ZvZTnVnz_KhpinEbZWYAT8mKMuEVKmL27vK_8A9Q&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTkapydOdS08EcqplBaQfMFO2OT8q4iPkI_Pzlm1h6MQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2gRmvwbfubYbBq7FdbNllH_9BPVnCpD7ckGaXG_E8WQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn7rGq7j0uecBc4NV4w_waiz1kMnyNc9On5fWpe7_TyQ&s"
    ]
},
{
    name: "Porsche 911",
    preview: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5S4cD8zcnRSmFGhtDPq-800b4yzgaEixRYTU7szn08w&s=10",
    images: [
        "https://cimg1.ibsrv.net/ibimg/hgm/1920x1080-1/100/787/porsche-911-carrera_100787037.jpg",
        "https://www.topgear.com/sites/default/files/cars-car/image/2024/02/pcgb20_0589_fine.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDAHc2LHQ8OIBRqYeNPpocHTTYTIsG5sdo9-FlhHxPKQ&s=10",
        "https://imgd.aeplcdn.com/664x374/cw/ec/39232/Porsche-992-911-Rear-view-154387.jpg?wm=0&q=80"
    ]
},
{
    name: "BMW M4",
    preview: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJvavRCBzEaYSD40CsGdNF4gHgfALRFfmzQBAu5bCnWQ&s=10",
    images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJvavRCBzEaYSD40CsGdNF4gHgfALRFfmzQBAu5bCnWQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMXdW5hHMCv3aFSJaUjg4CvSCAFBqMoNGv726OO7yf7w&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhmBumaUaINpuYmWLXhWgAYgCpLSZzDyJ4ebNqs-DZIA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ10wzqmFafHhVNl0k9ojPa8zwbNnm4EnLDlH-i3R_ZA&s=10"
    ]
},
{
    name: "Audi R8",
    preview: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPZiilg-2m-_Vy2ZQbzy38Ei3zMoDNrtjb_8hk1LzGEw&s=10",
    images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCLYPH65P7rNIe5cgkRyQdbmEMkaR7IUNOizHk17KDtA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5RPCLmhJh6fovHUSWSo0uMjTQVSQYR4i7GfgCZHgfsw&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlI3aRnOm4GxuF3a8fu97n4OCGK4UFuF0P4FYKPfJHlQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAMcVTbJ1SjBvY0w93xYNC7_idkQzWoRg1uiovcfyh4Q&s=10"
    ]
}
];

const carList = document.querySelector(".car-list");
const imageSlider = document.querySelector(".image-slider");
const carName = document.getElementById("carName");

function loadCar(index){

    const car = cars[index];

    carName.textContent = car.name;

    imageSlider.innerHTML = "";

    car.images.forEach(image => {

        const img = document.createElement("img");

        img.src = image;
        img.classList.add("slide-image");

        imageSlider.appendChild(img);
    });

    document.querySelectorAll(".car-card").forEach(card=>{
        card.classList.remove("active");
    });

    document.querySelectorAll(".car-card")[index].classList.add("active");

    imageSlider.scrollLeft = 0;
}

cars.forEach((car,index)=>{

    const card = document.createElement("div");

    card.classList.add("car-card");

    card.innerHTML = `
    <img src="${car.preview}" alt="${car.name}">
    <h3>${car.name}</h3>
    <button class="wishlist-btn" data-index="${index}">
        ❤️ Add to Wishlist
    </button>
`;
    const button = card.querySelector(".wishlist-btn");

// Check if already in wishlist
if (wishlist.includes(car.name)) {
    button.textContent = "❌ Remove from Wishlist";
}

button.addEventListener("click", (e) => {
    e.stopPropagation();

    if (wishlist.includes(car.name)) {

        // Remove from wishlist
        wishlist = wishlist.filter(item => item !== car.name);

        button.textContent = "❤️ Add to Wishlist";

    } else {

        // Add to wishlist
        wishlist.push(car.name);

        button.textContent = "❌ Remove from Wishlist";
    }

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistCount();
});
    card.addEventListener("click",()=>{
        loadCar(index);
    });

    carList.appendChild(card);
});

loadCar(0);
