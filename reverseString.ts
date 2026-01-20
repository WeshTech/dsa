const myName = "David";

const stringReverse = (userName: string): string => {
  return userName.toLowerCase().split("").reverse().join("");
};

const customReverse = (userName: string): string => {
  let reversedString = userName.split("");
  let length = userName.length;

  for (let i = 0; i < length / 2; i++) {
    const temp = reversedString[length - 1 - i];
    reversedString[length - 1 - i] = reversedString[i]!;
    reversedString[i] = temp!;
  }

  return reversedString.join("");
};

const customReversedName = customReverse(myName);
console.log({ customReversedName });

//this O(n)^2
const simpleCustom = (userName: string): string => {
  let reversedString = userName.split("");
  let newReversedString = "";
  const length = reversedString.length;

  for (let i = length - 1; i >= 0; i--) {
    newReversedString += reversedString[i]!;
  }

  return newReversedString;
};

const simpleReversed = simpleCustom(myName);
console.log(`Returning reversed Simple String ${simpleReversed}`);

//most effiscient O(n)
const userName = "washington";

const reverseName = (name: string): string => {
  const length = name.length;
  let nameArray = new Array(length);

  for (let i = 0, j = length - 1; j >= 0; i++, j--) {
    nameArray[i] = name[j];
  }

  return nameArray.join("");
};

const effiscientName = reverseName(userName);
console.log(effiscientName);
