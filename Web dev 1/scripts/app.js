const headings = document.querySelectorAll("h1");

for (const heading of headings) {
    heading.textContent = "Media Application";
    heading.style.backgroundColor = "yellow";
}


const mediaTitle = "Trainspotting";
const creator = "Irvine Welsh";
const category = "Book";
const releaseYear = 1993;
let rating = 9;
let isCompleted = false;
rating = rating + 1;
const mediaItem1 = {title: "Batman", creator: "Bob Kane", category: "Comic", releaseYear: 1939, rating: 8, isCompleted: false};
const mediaItem2 = {title: "Superman", creator: "Jerry Siegel", category: "Comic", releaseYear: 1938, rating: 9, isCompleted: true};
const mediaItem3 = {title: "The Matrix", creator: "The Wachowskis", category: "Movie", releaseYear: 1999, rating: 10, isCompleted: true};
const mediaItem4 = {title: "The Witcher", creator: "Andrzej Sapkowski", category: "Book", releaseYear: 1993, rating: 8, isCompleted: false};
const mediaItem5 = {title: "Breaking Bad", creator: "Vince Gilligan", category: "TV Show", releaseYear: 2008, rating: 10, isCompleted: true};  
const mediaItem6 = {title: "The Legend of Zelda", creator: "Shigeru Miyamoto", category: "Video Game", releaseYear: 1986, rating: 9, isCompleted: false};
const mediaItem7 = {title: "The Beatles", creator: "John Lennon, Paul McCartney, George Harrison, Ringo Starr", category: "Music", releaseYear: 1960, rating: 10, isCompleted: true};
const mediaItem8 = {title: "The Lord of the Rings", creator: "J.R.R. Tolkien", category: "Book", releaseYear: 1954, rating: 10, isCompleted: true};
const mediaItem9 = {title: "The Godfather", creator: "Mario Puzo", category: "Movie", releaseYear: 1972, rating: 10, isCompleted: true};
const mediaItem10 = {title: "Game of Thrones", creator: "George R.R. Martin", category: "Book", releaseYear: 1996, rating: 9, isCompleted: false};
const mediaItem11 = {title: "The Dark Knight", creator: "Christopher Nolan", category: "Movie", releaseYear: 2008, rating: 9, isCompleted: true};

const mediaCollection = [
    mediaItem1,
    mediaItem2,
    mediaItem3,
    mediaItem4,
    mediaItem5,
    mediaItem6,
    mediaItem7,
    mediaItem8,
    mediaItem9,
    mediaItem10,
    mediaItem11,
]
    for (let i = 0; i < mediaCollection.length; i++) 
{
    if (mediaCollection[i].category === "Comic")
    {
    console.log(`Title: ${mediaCollection[i].title}`);
    console.log(`Creator: ${mediaCollection[i].creator}`);
    console.log(`Category: ${mediaCollection[i].category}`);
    console.log(`Release Year: ${mediaCollection[i].releaseYear}`);
    console.log(`Rating: ${mediaCollection[i].rating}`);
    console.log(`Completed: ${mediaCollection[i].isCompleted}`);
    console.log("--------------------");
    }
}
let movieCount = 0;
for (let filmcount = 0; filmcount < mediaCollection.length; filmcount++) {
    if (mediaCollection[filmcount].category === "Movie") {
        movieCount++;
        console.log(`Title: ${mediaCollection[filmcount].title}`);
        console.log(`Creator: ${mediaCollection[filmcount].creator}`);
        console.log(`Category: ${mediaCollection[filmcount].category}`);
        console.log(`Release Year: ${mediaCollection[filmcount].releaseYear}`);
        console.log(`Rating: ${mediaCollection[filmcount].rating}`);
        console.log(`Completed: ${mediaCollection[filmcount].isCompleted}`);
        console.log(`Movie number: ${movieCount}`);
        console.log("--------------------");
    }
}
console.log(`Number of Movies: ${movieCount}`);

document.getElementById("mediaTitle").textContent = `Title: ${mediaTitle}`;
document.getElementById("creator").textContent = `Creator: ${creator}`;
document.getElementById("category").textContent = `Category: ${category}`;
document.getElementById("releaseYear").textContent = `Release Year: ${releaseYear}`;
document.getElementById("rating").textContent = `Rating: ${rating}`;

const mediaItem = {
    title: mediaTitle,
    creator: creator,
    category: category,
    releaseYear: releaseYear,
    rating: rating,
    isCompleted: isCompleted
    
}

const pSummary = document.getElementById("summary");
 pSummary.textContent = `We have ${mediaCollection.length} items in our collection.`;

const pIntro = document.getElementById("intro");
const introText = pIntro.textContent;
pIntro.innerHTML = `<strong>Introduction:</strong> ${introText}`;

const displayButton = document.getElementById("display");
const collectionBody = document.getElementById("collectionBody");

displayButton.addEventListener("click", function() {
    displayCollection(mediaCollection);
});

function displayCollection(collection) {
    collectionBody.replaceChildren();

    for (const item of collection) {
        const row = document.createElement("tr");
        const values = [
            item.title,
            item.creator,
            item.category,
            item.releaseYear,
            item.rating,
            item.isCompleted ? "Yes" : "No"
        ];

        for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = String(value);
            row.appendChild(cell);
        }

        collectionBody.appendChild(row);
    }
}

// console.log(`Title: ${mediaItem.title}`);
// console.log(`Creator: ${mediaItem.creator}`);
// console.log(`Category: ${mediaItem.category}`);
// console.log(`Rating: ${mediaItem.rating}`);
// console.log(`Completed: ${mediaItem.isCompleted}`);
// console.log(mediaCollection[4]);
// console.log(mediaCollection.length);

// const mediaItem11 = {title: "The Dark Knight", creator: "Christopher Nolan", category: "Movie", releaseYear: 2008, rating: 9, isCompleted: true};
// mediaCollection.push(mediaItem11);
// console.log(mediaCollection[10]);
// console.log(mediaCollection.length);
// mediaCollection.pop();
// console.log(mediaCollection.length);

