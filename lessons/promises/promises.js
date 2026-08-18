let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise is resolved!");
    }, 2000);
});

let anotherPromise = new Promise((clear, rejected) => {
    setTimeout(()=> {
        clear('Promise is "cleared')
    }, 2000)
})

//This method, you are logging the entire Promise object/function
console.log(promise);
console.log(anotherPromise)

//Promises .then and .catch

// Using .then(), you get the value of whatever your 'resolve'
// Similarly, using .catch(), you get the value of whatever you
// 'reject'
promise 
    .then(value => console.log(value))
    .catch(error => console.log("Error: ", error))
    .finally(()=> console.log("Promise is settled!"))

    // Using .finally() it will always fulfilled or rejected