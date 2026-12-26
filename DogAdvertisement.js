const BASE_URL = "https://dog.ceo/api";
const dogImage = document.getElementById("DogImage");
const quitButton = document.getElementById("DogQuitButton");
const dogPopUpBox = document.getElementById("DogPopUpBox")
const body = document.querySelector("body");

const nameOfTheDog = document.getElementById("NameOfTheDog");
const ageOfTheDog = document.getElementById("AgeOfTheDog");
const nameOfTheOwnerOfTheDog = document.getElementById("NameOfTheOwnerOfTheDog");
const thePlaceWhereTheDogLost = document.getElementById("ThePlaceWhereTheDogLost");
const noteContent = document.getElementById("Note");


const note = [
  "Have you seen my dog?",
  "My dog has been missing since last night.",
  "Please help me find my best friend.",
  "He was last seen near the park.",
  "She is wearing a red collar with a name tag.",
  "He is very friendly, but he gets scared easily.",
  "Please call me if you see her.",
  "I've looked everywhere, but I can't find him.",
  "The gate was open, and she ran out.",
  "He is a part of our family.",
  "My children miss her so much.",
  "We are offering a reward for his safe return.",
  "Please don't chase him, just give me a call.",
  "I just want my dog to come home safely.",
  "Any information would be greatly appreciated."
];

const so = (mang) => Math.floor(Math.random() * mang.length);

let a = so(tenCho)
let b = so(tenNguoi)
let c = so(diaDiem)
let d = so(note)
let e = Math.floor(Math.random() * 9) + 3;

nameOfTheDog.textContent = "Name: " + tenCho[a];
ageOfTheDog.textContent = "Age: " + e;
nameOfTheOwnerOfTheDog.textContent = "Owner: " + tenNguoi[b];
thePlaceWhereTheDogLost.textContent = "Last seen: " + diaDiem[c];
noteContent.textContent = "Note: " + note[d];




body.style.overflow = "hidden"



quitButton.addEventListener("click",() =>{
    dogPopUpBox.style.display = "none"
    body.style.overflow= ""
})
// Hàm lõi: mọi request đều đi qua đây
async function dogApi(path) {
  const res = await fetch(`${BASE_URL}/${path}`);
  const data = await res.json();
  if (!res.ok || data.status !== "success") {
    throw new Error(data.message || `Lỗi HTTP ${res.status}`);
  }
  return data.message;
}


// Các chức năng xây trên hàm lõi
const getRandomDog   = ()      => dogApi("breeds/image/random");
const getRandomDogs  = (n)     => dogApi(`breeds/image/random/${n}`);
const getBreeds      = ()      => dogApi("breeds/list/all");
const getDogByBreed  = (breed) => dogApi(`breed/${breed}/images/random`);


getRandomDog()
  .then(url => dogImage.src = url)
  .catch(err => console.error(err.message));