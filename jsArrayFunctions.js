const characters = [
  {
    name: "Luke Skywalker",
    height: "172",
    mass: "77",
    hair_color: "blond",
    eye_color: "blue",
    gender: "male",
  },
  {
    name: "Darth Vader",
    height: "202",
    mass: "136",
    hair_color: "none",
    eye_color: "yellow",
    gender: "male",
  },
  {
    name: "Leia Organa",
    height: "150",
    mass: "49",
    hair_color: "brown",
    eye_color: "blue",
    gender: "female",
  },
];

//every
//is everyone taller than 160?
const allTallerThan160 = characters.every(
  (character) => character.height > 160
);
// console.log('All taller than 160:', allTallerThan160); // false
//everyone that has blue eyes?
const allWithBlueEyes = characters.every(
  (character) => character.eye_color === "blue"
);
// console.log('All with blue eyes:', allWithBlueEyes); // false
// is everyone brown hair?
const allWithBrownHair = characters.every(
  (character) => character.hair_color === "brown"
);
// console.log('All with brown hair:', allWithBrownHair); // false

//reduce
//total mass of all characters
//.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue) initial value is 0 so it is not undefined
const totalMass = characters.reduce(
  (total, character) => total + parseInt(character.mass),
  0
);
// console.log('Total mass of all characters:', totalMass); // 262
//total height of all characters
const totalHeight = characters.reduce(
  (total, character) => total + parseInt(character.height),
  0
);
// console.log('Total height of all characters:', totalHeight); // 524
//total number of characters by eye color
const eyeColorCount = characters.reduce((count, character) => {
  count[character.eye_color] = (count[character.eye_color] || 0) + 1;
  return count;
}, {});
// console.log('Total number of characters by eye color:', eyeColorCount); // { blue: 2, yellow: 1 }

//sort
//sort by mass
//.sort((a, b) => a.property - b.property) for ascending order
//sort(a, b) => b.property - a.property) for descending order
const sortByMass = characters
  .sort((a, b) => b.mass - a.mass)
  .map((character) => character.name);
// console.log('Sort by mass:', sortByMass); // Vader, Luke, Leia
//sort by height
const sortByHeight = characters
  .sort((a, b) => a.height - b.height)
  .map((character) => character.name);
// console.log('Sort by height:', sortByHeight); // Leia, Luke, Vader
//sort by name
const sortByName = characters
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((character) => character.name);
// console.log('Sort by name:', sortByName); // Darth, Leia, Luke
//sort by gender
const sortByGender = characters
  .sort((a, b) => {
    if (a.gender === "female") return 1;
    return -1;
  })
  .map((character) => character.name);
// console.log("Sort by gener:", sortByGender); // Luke, Vader, Leia

//some
//.some() method tests whether at least one element in the array passes the test implemented by the provided function. It returns a Boolean value.
//is there at least one character with blue eyes?
const hasBlueEyes = characters.some(
  (character) => character.eye_color === "blue"
);
// console.log('At least one character with blue eyes:', hasBlueEyes); // true
//is there at least one character taller than 210?
const hasTallerThan210 = characters.some((character) => character.height > 210);
// console.log('At least one character taller than 210:', hasTallerThan210); // false
//is there at least one character that has mass less than 50?
const hasMassLessThan50 = characters.some((character) => character.mass < 50);
// console.log('At least one character with mass less than 50:', hasMassLessThan50); // true
//is there at least one character with brown hair?
const hasBrownHair = characters.some(
  (character) => character.hair_color === "brown"
);
// console.log('At least one character with brown hair:', hasBrownHair); // true

//map
//.map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
//get array of all names of characters
const allNames = characters.map((character) => character.name);
// console.log('Array of all names:', allNames); // ['Luke Skywalker', 'Darth Vader', 'Leia Organa']
//get array of all heights of characters
const allHeights = characters.map((character) => character.height);
// console.log('Array of all heights:', allHeights); // ['172', '202', '150']
//get array of all hair colors of characters
const allHairColors = characters.map((character) => character.hair_color);
// console.log('Array of all hair colors:', allHairColors); // ['blond', 'none', 'brown']
//get array of all first names of characters
const allFirstNames = characters.map(
  (character) => character.name.split(" ")[0]
);
// console.log('Array of all first names:', allFirstNames); // ['Luke', 'Darth', 'Leia']

//filter
//.filter() method creates a new array with all elements that pass the test implemented by the provided function.
//get characters with mass greater than 100
const massGreaterThan100 = characters.filter(
  (character) => character.mass > 100
);
console.log(
  "Characters with mass greater than 100:",
  massGreaterThan100.map((character) => character.name)
); // [Darth Vader]
//get characters with height less than 200
const heightLessThan200 = characters
  .filter((character) => character.height < 200)
  .map((character) => character.name);
console.log("Characters with height less than 200:", heightLessThan200); // [Luke, Leia]
//get characters with height less than 200 and return only their names
const heightLessThan200Names = characters
  .filter((character) => character.height < 200)
  .map((character) => character.name);
console.log(
  "Names of characters with height less than 200:",
  heightLessThan200Names
); // ['Luke Skywalker', 'Leia Organa']
//get characters with hair color blonde
const hairColorBlonde = characters
  .filter((character) => character.hair_color === "blond")
  .map((character) => character.name);
console.log("Characters with hair color blonde:", hairColorBlonde); // [Luke Skywalker]
