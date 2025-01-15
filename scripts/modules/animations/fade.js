// Description: A module to fade in and out elements.

export function fadeIn(element, duration = 1000) {
    // Set the initial opacity of the element
    element.style.opacity = 0;
    element.style.transition = `opacity 0ms`;

    // Trigger the animation
    setTimeout(() => {
        element.style.opacity = 1;
        element.style.transition = `opacity ${duration}ms`;
    }, 10);

}

export function fadeOut(element, duration = 1000) {
    // Set the initial opacity of the element
    element.style.opacity = 1;
    element.style.transition = `opacity ${duration}ms`;

    // Trigger the animation
    setTimeout(() => {
        element.style.opacity = 0;
        element.style.transition = `opacity 0ms`;
    }, 10);
}