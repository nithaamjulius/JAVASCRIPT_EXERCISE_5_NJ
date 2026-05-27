// TODO: Create an array called numbers with values 1 through 5

let numbers = [1, 2, 3, 4, 5];

// TODO: Write a for loop that prints each number in the array

for (number of numbers) {
  console.log(number);
}

// TODO: Write a while loop that counts down from 5 to 1

let n = 5;
while (n > 0) {
  console.log(n);
  n--;
}

// TODO: Create a loop that prints only even numbers from the numbers array

for (let x = 0; x < numbers.length; x++) {
  if (numbers[x] % 2 === 0) {
    console.log(numbers[x]);
  }
}

// TODO: Create a loop that calculates the sum of all numbers in the array

let sum = 0;
for (let y = 0; y < numbers.length; y++) {
  sum += numbers[y];
}
console.log(sum);
