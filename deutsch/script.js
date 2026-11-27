window.addEventListener("scroll", () => {
	const element = document.getElementById("navbar");

	if (window.scrollY > 0) {
		element.classList.add("border");
	} else {
		element.classList.remove("border");
	}
});
