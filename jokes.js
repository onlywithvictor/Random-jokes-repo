// Using async await method
 const button = document.querySelector(".click");
 const container = document.querySelector(".box");

const getJoke = async () => {
     try {
         let data = await ( await fetch("https://api.chucknorris.io/jokes/random")).json();
         let joke = data.value;
         container.textContent = joke;

     } catch (error) {
         console.log(error);
     }
 }

// https://api.chucknorris.io/jokes/random

// using .then and .catch method

// const getJoke = () => {
//     // .then takes in a call back fucntion ()
//     fetch("https://api.chucknorris.io/jokes/random").then(data => {
//         return data.json();
//     }).then(joke => {
//         container.textContent = joke.value;
//     }).catch(error => {
//         console.log(error);
//     });
// }

button.addEventListener('click', getJoke);


