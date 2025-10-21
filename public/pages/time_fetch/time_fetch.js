export function showCurrentDate() {
    const date = new Date().toLocaleDateString("en-GB", {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    console.log("23")

    const code = `
    const date = new Date().toLocaleDateString("en-GB", {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
    });
    `.trim();

    document.getElementById("dateCode").textContent = code;
    document.getElementById("dateOutput").textContent =`Today's Date: ${date}`;
}
