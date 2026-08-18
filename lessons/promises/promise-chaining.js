let promise = new Promise((resolve, reject)=> {
    setTimeout(()=> {
        resolve(1)
    }, 1000);
})

promise
    .then(value => {
        console.log(value) // 1
        return value + 2; // Pass it to the next .then()
    })
    .then(value => {
        console.log(value) // 3
        return value *3 ;  // Pass it to the next .then()
    })
    .then(value => {
        console.log(value) // 9
        return value
    })
    // .then(value => {
    //     console.log(value) // 3
    // })
    .catch(error => console.log(error))
    .finally(() => console.log("Finally for you to clean up actions"))

