window.addEventListener("scroll", () => {
	const element = document.getElementById("navbar");

	if (window.scrollY > 0) {
		element.classList.add("border");
		element.style.background = "#212121dd";
		element.style.color = "#e8e8e8";
	} else {
		element.classList.remove("border");
		element.style.background = "#e8e8e8dd";
		element.style.color = "#212121";
	}
});

const elements = document.querySelectorAll(".onscroll");

function getCenterElement() {
    const screenCenter = window.innerHeight / 2;

    let closestElement = null;
    let smallestDistance = Infinity;

    elements.forEach(element => {
        const rect = element.getBoundingClientRect();

        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elementCenter - screenCenter);

        if (distance < smallestDistance) {
            smallestDistance = distance;
            closestElement = element;
        }
    });

    return closestElement;
}

function updateElements() {
    const centerElement = getCenterElement();

    elements.forEach(element => {
        if (element === centerElement) {
            element.classList.add("visible");
            element.classList.remove("hidden");
        } else {
            element.classList.add("hidden");
            element.classList.remove("visible");
        }
    });
}

window.addEventListener("scroll", updateElements);
window.addEventListener("resize", updateElements);

// Run once on page load
updateElements();

// fog checkbox
const fogCheckbox = document.getElementById("fogCheckbox");

if (fogCheckbox.checked) {
    document.querySelectorAll(".fog").forEach(el => {
        el.style.display = "block";
    });

    document.querySelectorAll(".bigfog").forEach(el => {
        el.style.display = "block";
    });
} else {
    document.querySelectorAll(".fog").forEach(el => {
        el.style.display = "none";
    });

    document.querySelectorAll(".bigfog").forEach(el => {
        el.style.display = "none";
    });
}
