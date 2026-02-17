console.log("===== STEP 1 =====");
const favMovies1 = ["Interstellar", "The Dark Knight", "Spirited Away", "Inception", "The Matrix"];
console.log(favMovies1);
console.log("Second movie:", favMovies1[1]);





console.log("===== STEP 2 =====");
const movies2 = new Array(5);
movies2[0] = "3 Idiots";
movies2[1] = "Devil Wears Prada";
movies2[2] = "Divergent";
movies2[3] = "Inception";
movies2[4] = "The Matrix";
console.log("First movie:", movies2[0]);





console.log("===== STEP 3 =====");
const movies3 = new Array(5);
movies3[0] = "3 Idiots";
movies3[1] = "Devil Wears Prada";
movies3[2] = "Divergent";
movies3[3] = "Inception";
movies3[4] = "The Matrix";





movies3.splice(2, 0, "Parasite");
console.log("Array length (should be 6):", movies3.length);





console.log("===== STEP 4 =====");
const movies4 = ["3 Idiots", "Devil Wears Prada", "Divergent", "Inception", "The Matrix"];
delete movies4[0]; 

console.log("Contents after delete:", movies4);
console.log("Index 0 is now:", movies4[0]); 





console.log("===== STEP 5 =====");
const movies5 = [
  "Interstellar",
  "The Dark Knight",
  "Spirited Away",
  "Inception",
  "The Matrix",
  "Parasite",
  "The Grand Budapest Hotel",
];

for (const index in movies5) {
  console.log(movies5[index]);
}





console.log("===== STEP 6 =====");
const movies6 = [
  "Interstellar",
  "The Dark Knight",
  "Spirited Away",
  "Inception",
  "The Matrix",
  "Parasite",
  "The Grand Budapest Hotel",
];

for (const movie of movies6) {
  console.log(movie);
}





console.log("===== STEP 7 =====");
const movies7 = [
  "Interstellar",
  "The Dark Knight",
  "Spirited Away",
  "Inception",
  "The Matrix",
  "Parasite",
  "The Grand Budapest Hotel",
];

const sortedMovies7 = movies7.slice().sort(); 
for (const movie of sortedMovies7) {
  console.log(movie);
}





console.log("===== STEP 8 =====");
const moviesILike = [
  "Interstellar",
  "The Dark Knight",
  "Spirited Away",
  "Inception",
  "The Matrix",
  "Parasite",
  "The Grand Budapest Hotel",
];

const leastFavMovies = ["Movie 43", "Cats (2019)", "The Emoji Movie"];


console.log("Movies I like:\n");
for (const m of moviesILike) console.log(m);

console.log("\nMovies I regret watching:\n");
for (const m of leastFavMovies) console.log(m);





console.log("===== STEP 9 =====");
let movies9 = moviesILike.concat(leastFavMovies); 

movies9 = movies9.slice().sort().reverse(); 

console.log(movies9);





console.log("===== STEP 10 =====");

console.log("Last item:", movies9.at(-1));





console.log("===== STEP 11 =====");


console.log("First item:", movies9.shift());





console.log("===== STEP 12 =====");


let movies12 = moviesILike.concat(leastFavMovies); 

const dislikedSet = new Set(leastFavMovies);



const dislikedIndices = movies12
  .map((movie, idx) => (dislikedSet.has(movie) ? idx : -1))
  .filter((idx) => idx !== -1);

console.log("Disliked indices:", dislikedIndices);



const replacements = ["Arrival", "Whiplash", "Up"]; 

dislikedIndices.forEach((idx, i) => {
  movies12[idx] = replacements[i];
});

console.log("Updated movies array:", movies12);





console.log("===== STEP 13 =====");
const movies13 = [
  ["Interstellar", 1],
  ["The Dark Knight", 2],
  ["Spirited Away", 3],
  ["Inception", 4],
  ["The Matrix", 5],
];


const onlyNames13 = movies13
  .filter((item) => typeof item[0] === "string") 
  .map((item) => item[0]); 

console.log(onlyNames13);





console.log("===== STEP 14 =====");
const employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

const showEmployee = function (arr) {
  console.log("Employees:\n");
  for (const emp of arr) {
    console.log(emp.toUpperCase());
  }
};

showEmployee(employees);





console.log("===== STEP 15 =====");
function filterValues(arr) {
  
    
  return arr.filter((v) => v !== false && v !== null && v !== 0 && v !== "");
}

console.log(filterValues([58, "", "abcd", true, null, false, 0])); // [58, "abcd", true]





console.log("===== STEP 16 =====");
function getRandomItem(arr) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

const numbers16 = [1,2,3,4,5,6,7,8,9,10];
console.log("Random item:", getRandomItem(numbers16));





console.log("===== STEP 17 =====");
function getLargestNumber(arr) {
  return Math.max(...arr);
}

console.log("Largest number:", getLargestNumber([10, 4, 88, 21, 3, 100, 7]));
