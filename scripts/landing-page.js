const professionnalContainer = document.getElementById("experience-professionnal");
const academicContainer = document.getElementById("experience-academic");

document.getElementById("btn-toggle-professionnal").addEventListener("click", toggleProfessionnal);
document.getElementById("btn-toggle-academic").addEventListener("click", toggleAcademic);

function toggleAcademic() {
    academicContainer.classList.remove('hidden');
    document.getElementById("btn-toggle-professionnal").style.textDecoration = "none";

    professionnalContainer.classList.add('hidden');
    document.getElementById("btn-toggle-academic").style.textDecoration = "underline";
}

function toggleProfessionnal() {
    professionnalContainer.classList.remove('hidden');
    document.getElementById("btn-toggle-professionnal").style.textDecoration = "underline";

    academicContainer.classList.add('hidden');
    document.getElementById("btn-toggle-academic").style.textDecoration = "none";
}