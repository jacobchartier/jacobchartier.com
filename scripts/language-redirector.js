import { redirect } from "./modules/utils/redirection.js";

window.onload = () => {
    let language = navigator.language || navigator.userLanguage;
    language.slice(0, 2);

    switch (language) {
        case "fr":
            redirect("fr/index.html");
            break;

        default:
            redirect("en/index.html");
            break;
    }
}