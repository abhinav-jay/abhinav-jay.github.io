document.getElementById("loader").style.display = "block";
document.getElementById("bigwrap").style.display = "none";

setTimeout(() => {
	document.getElementById("loader").classList.add("disappear");
	document.getElementById("bigwrap").style.display = "block";
	console.log("flag");
}, 1000);

window.addEventListener("scroll", () => {
	const element = document.getElementById("navbar");

	if (window.scrollY > 0) {
		element.classList.add("border");
		element.style.background = "#212121dd";
		element.style.color = "#e8dfc9";
	} else {
		element.classList.remove("border");
		element.style.background = "#e8dfc9dd";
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


const section = document.querySelector(".horizontal-section");
const content = document.querySelector(".horizontal-content");

function updateScroll() {
	const sectionTop = section.offsetTop;
	const scrollDistance =
		section.offsetHeight - window.innerHeight;

	const horizontalDistance =
		content.scrollWidth - window.innerWidth;

	const scrollProgress = Math.max(
		0,
		Math.min(
			1,
			(window.scrollY - sectionTop) / scrollDistance
		)
	);

	content.style.transform =
		`translateX(-${scrollProgress * horizontalDistance}px)`;
}

window.addEventListener("scroll", updateScroll);
window.addEventListener("resize", updateScroll);

updateScroll();

const cursor = document.querySelector(".cursor");

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

// Track mouse position
document.addEventListener("mousemove", (e) => {
	mouseX = e.clientX;
	mouseY = e.clientY;
});

// Smooth cursor animation
function animate() {
	cursorX += (mouseX - cursorX) * 0.18;
	cursorY += (mouseY - cursorY) * 0.18;

	cursor.style.left = cursorX + "px";
	cursor.style.top = cursorY + "px";

	requestAnimationFrame(animate);
}

animate();

// Grow cursor on interactive elements
const interactiveElements = document.querySelectorAll(
	"a, button, input, [role='button']"
);

interactiveElements.forEach((element) => {
	element.addEventListener("mouseenter", () => {
		cursor.classList.add("active");
	});

	element.addEventListener("mouseleave", () => {
		cursor.classList.remove("active");
	});
});

const element = document.querySelector(".house");
const houseRight = document.getElementById("houseright");

element.addEventListener("mouseenter", () => {
	houseRight.classList.add("big");
	// document.querySelector("#houseright p").classList.add("border");
	document.querySelector("#houseright .container .dollar").classList.add("big");
});
element.addEventListener("mouseleave", () => {
	houseRight.classList.remove("big");
	// document.querySelector("#houseright p").classList.remove("border");
	document.querySelector("#houseright .container .dollar").classList.remove("big");
});


const building = document.querySelector(".emptyBuilding");
const buildingright = document.getElementById("emptyBuildingRight");

building.addEventListener("mouseenter", () => {
	buildingright.classList.add("big");
	document.querySelector("#emptyBuildingRight .container .dollar").classList.add("big");
});
building.addEventListener("mouseleave", () => {
	buildingright.classList.remove("big");
	document.querySelector("#emptyBuildingRight .container .dollar").classList.remove("big");
});


const sign = document.querySelector(".kreuzbergSign");
const signright = document.getElementById("kreuzbergSignRight");

sign.addEventListener("mouseenter", () => {
	signright.classList.add("big");
	document.querySelector(".kreuzbergSign div").classList.add("gradient-text");
});
sign.addEventListener("mouseleave", () => {
	signright.classList.remove("big");
	document.querySelector(".kreuzbergSign div").classList.remove("gradient-text");
});
