const DELAY = 10 * 60 * 1000;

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
  "My dog was last seen near the park.",
  "My friend is wearing a red collar with a name tag.",
  "It is very friendly, but it gets scared easily.",
  "Please call me if you see my dog.",
  "I've looked everywhere, but I can't find my dog.",
  "The gate was open, and my dog ran out.",
  "My dog is a part of our family.",
  "My children miss their dog so much.",
  "We are offering a reward for our dog's safe return.",
  "Please don't chase my dog, just give me a call.",
  "I just want my dog to come home safely.",
  "Any information would be greatly appreciated."
];

function showDogPopUp() {
nameOfTheDog.textContent = "Name: " + tenCho[so(tenCho)];
  ageOfTheDog.textContent = "Age: " + (Math.floor(Math.random() * 9) + 3);
  nameOfTheOwnerOfTheDog.textContent = "Owner: " + tenNguoi[so(tenNguoi)];
  thePlaceWhereTheDogLost.textContent = "Last seen: " + diaDiem[so(diaDiem)];
  noteContent.textContent = "Note: " + note[so(note)];

  dogImage.removeAttribute("src");
  getRandomDog()
    .then(url => dogImage.src = url)
    .catch(err => {
      dogImage.alt = "Không tải được ảnh";
      console.error(err.message);
    });
      dogPopUpBox.style.display = "";
      body.style.overflow = "hidden";
}

const so = (mang) => Math.floor(Math.random() * mang.length);



quitButton.addEventListener("click",() =>{
    dogPopUpBox.style.display = "none"
    body.style.overflow= "";
    localStorage.setItem("dogClosedAt", Date.now());
    setTimeout(showDogPopUp, DELAY);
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


const remaining = Number(localStorage.getItem("dogClosedAt")) + DELAY - Date.now();
if (remaining > 0) {
  dogPopUpBox.style.display = "none";
  body.style.overflow = "";
  setTimeout(showDogPopUp, remaining);
} else {
  showDogPopUp()
}