const arr = Array(10).fill(42);
console.log(arr);
arr.splice(5, 0, "answer");
console.log(arr);
console.log(arr.find((el) => el == "answer"));
