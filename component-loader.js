async function loadComponent(elementId, filePath) {
    const container = document.getElementById(elementId);

    if (!container) return;

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error("Unable to load " + filePath);
        }

        container.innerHTML = await response.text();
    } catch (error) {
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("header-placeholder", "components/header.html");
    loadComponent("sidebar-placeholder", "components/sidebar.html");
    loadComponent("footer-placeholder", "components/footer.html");
});