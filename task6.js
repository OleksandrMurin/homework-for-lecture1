const person = {
  name: "Bobby",
  age: 26,
  hoursSpent: {
    "clash royale": 456,
    "dota 2": 4000,
    minecraft: 600,
    "baldur's gate 3": 300,
  },
  tierListOfFavoriteAnimals: {
    rank1: "Capybara",
    rank2: "Raccoon",
    rank3: "Red Panda",
    rank4: "Cat",
    rank5: "Otter",
  },
  isMarried: false,
  isJobless: true,
};

//якщо нас цікавлять тільки тільки назви ігор
console.log("Favorite games: ", Object.keys(person.hoursSpent));

//якщо нас цікавлять лише назви тварин а не топ
console.log(
  "Favorite animals: ",
  Object.values(person.tierListOfFavoriteAnimals)
);

console.log(
  "Is there a family parametr in obj? ",
  Object.hasOwn(person, "hasFamily")
);
