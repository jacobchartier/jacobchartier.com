// Description: A module to slide in and out elements.

export function slideIn(element, direction, distance = `100px`, duration = 1000) {
    // Set the initial styles for the element
    element.style.position = `relative`;
    element.style.transition = `0ms`;

    // Set the initial position of the element
    switch (direction) {
        case `left`:
        case `right`:
            element.style.transform = `translateX(${direction === `left` ? `-` : ``}${distance})`;
            break;

        case `up`:
        case `down`:
            element.style.transform = `translateY(${direction === `up` ? `-` : ``}${distance})`;
            break;

        default:
            console.warn(`Invalid direction: ${direction}, defaulting to down`);
            element.style.transform = `translateY(${distance})`;
    }

    // Trigger the animation
    setTimeout(() => {
        element.style.transform = `translate(0, 0)`;
        element.style.transition = `${duration}ms`;
    }, 10);
}

export function slideOut(element, direction, distance = `100px`, duration = 1000) {
    // Set the initial styles for the element
    element.style.position = `relative`;
    element.style.transition = `${duration}ms`;

    // Set the initial position of the element
    switch (direction) {
        case `left`:
        case `right`:
            element.style.transform = `translateX(${direction === `left` ? `-` : ``}${distance})`;
            break;

        case `up`:
        case `down`:
            element.style.transform = `translateY(${direction === `up` ? `-` : ``}${distance})`;
            break;

        default:
            console.warn(`Invalid direction: ${direction}, defaulting to up`);
            element.style.transform = `-translateY(${distance})`;
    }

    // Trigger the animation
    setTimeout(() => {
        element.style.display = `none`;
    }, duration);
}