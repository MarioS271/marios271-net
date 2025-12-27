const BUTTON_OPEN_TEXT = "Open All";
const BUTTON_CLOSE_TEXT = "Close All";

const container = document.getElementById("container-projects");
const details_array = [...container.querySelectorAll("details")];
const button = document.getElementById("show-hide-button-projects");

button.addEventListener("click", () => {
    const should_close = button.textContent == BUTTON_CLOSE_TEXT;
    
    if (should_close)
        button.textContent = BUTTON_OPEN_TEXT;
    else 
        button.textContent = BUTTON_CLOSE_TEXT;

    details_array.forEach(element => {
        element.open = !should_close;
    });
});