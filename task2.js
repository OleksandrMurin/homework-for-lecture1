const arr = [
  "adsfasdfdf",
  11233,
  true,
  "array",
  "John Pork",
  321,
  false,
  "null",
  999,
  "undefined",
];

const printTypeWithForEach = () => {
  arr.forEach((el) => console.log(typeof el));
};

const printTypeWithFor = () => {
  for (let i = 0; i < arr.length; i++) {
    console.log(typeof arr[i]);
  }
};

const printTypeWithWhile = () => {
  let i = 0;
  while (i < arr.length) {
    console.log(typeof arr[i]);
    i++;
  }
};

const printTypeWithDoWhile = () => {
  let i = 0;
  do {
    console.log(typeof arr[i]);
    i++;
  } while (i < arr.length);
};
