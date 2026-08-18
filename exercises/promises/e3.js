function maybeFail(shouldFail){
    let promise = new Promise((resolve, reject) => {
        if(shouldFail){
            reject("Failed")
        }else{
            resolve('OK')
        }
    })

    promise
        .then(value => console.log(value))
        .catch(error => console.log(error))
}

maybeFail(true)
maybeFail(false)