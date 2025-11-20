const container = document.querySelector('body');
const quoteText = document.getElementById('text');
const authorText = document.getElementById('author');
const newQuoteButton = document.getElementById('new-quote');
const byText = document.getElementById('footer');

// const quotes = 'https://api.api-ninjas.com/v2/randomquotes';
const quotes = 'https://dummyjson.com/quotes/random';

async function fetchQuote() {
    try {
        const response = await fetch(quotes);
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }
        const data = await response.json();
        quoteText.textContent = `${data.quote}`;
        authorText.textContent = `- ${data.author} -`;
    } catch (error) {
        quoteText.textContent = 'Failed to fetch a new quote. Please try again later.';
        console.error('There has been a problem with your fetch operation:', error);
    }
}

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
  }

function applyRandomColors() {
    const color = randomColor();
    container.style.backgroundColor = color;
    quoteText.style.color = color;
    authorText.style.color = color;
    newQuoteButton.style.backgroundColor = color;
    byText.style.backgroundColor = color;
}

newQuoteButton.addEventListener('click', async () => {
   await fetchQuote();
    applyRandomColors();
});

// Fetch an initial quote when the page loads
fetchQuote();