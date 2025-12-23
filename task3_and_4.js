const arr = [
  { name: "John Pork", age: 999, pets: ["pink piggy", "black hog"] },
  { name: "Valentin", age: 21, pets: ["cat", "parrot"] },
  { name: "Nazar", age: 20, pets: ["dog"] },
];

const filteredArr = arr.filter((el) => el.age > 20);
console.log(filteredArr);

//Task 4
const mapedArr = filteredArr.map((el) => {
  return { ...el, pets: [...el.pets, "sneaky mouse"] };
});
console.log(mapedArr);
