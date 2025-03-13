const professionnalContainer = document.getElementById("experience-professionnal");
const academicContainer = document.getElementById("experience-academic");

document.getElementById("btn-toggle-professionnal").addEventListener("click", toggleProfessionnal);
document.getElementById("btn-toggle-academic").addEventListener("click", toggleAcademic);

function toggleAcademic() {
    academicContainer.classList.remove('hidden');
    professionnalContainer.classList.add('hidden');
}

function toggleProfessionnal() {
    professionnalContainer.classList.remove('hidden');
    academicContainer.classList.add('hidden');
}