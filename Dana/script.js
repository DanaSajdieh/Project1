const quotes = [
    "Believe in yourself.",
    "Small steps lead to big results.",
    "Success starts with discipline.",
    "Never stop learning.",
    "Your effort will pay off."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}