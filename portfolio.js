const project1 = {
    title: "Kalkulator Zakat",
    description: "Tugas membuat kalkulator zakat menggunakan JS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/Kalkulator-zakat.git/"
}

const project2 = {
    title: "Lampu lalu-lintas",
    description: "Tugas membuat simulasi lampu lalu-lintas menggunakan JS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/lampu-merah-project.git/"
}
const project3 = {
    title: "Kalkulator",
    description: "Tugas membuat kalkulator menggunakan JS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/kalkulator-project.git/"
}
const project4 = {
    title: "landing page",
    description: "Tugas membuat landing page menggunakan HTML dan CSS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/lampu-merah-project.git/"
}
const project5 = {
    title: "Todo list project",
    description: "Tugas membuat todo list menggunakan JS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/todo-list-project.git/"
}
const project6 = {
    title: "Validasi Project",
    description: "Tugas membuat validasi SIM menggunakan JS",
    image: "./img/code.jpg",
    link: "https://ahmdsan.github.io/validasi-sim-project.git/"
}

const project = [project1, project2, project3, project4, project5, project6]

function openLinkInNewTab(button) {
        // Mengambil nilai data-link dari atribut data pada tombol
        var linkUrl = button.getAttribute('data-link');
        
        // Membuka URL dalam tab baru
        window.open(linkUrl, "_blank");
    }


   for (var i = 0; i < tugas.length; i++) {
        var li = document.createElement("li");
        li.className = "item-tugas";
        li.innerHTML =
            "<span>" + tugas[i] +'</span><button onclick="hapus(' +i +')">Hapus</button>'
            daftar.appendChild(li)
    }

    
const btn = document.getElementById("button")  

btn.addEventListener("click", function (){
    var linkUrl = btn.getAttribute("data-link")

    window.open(linkUrl, "_blank")
})