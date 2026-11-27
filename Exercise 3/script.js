
const registration = new Promise(function (resolve, reject) {

    let registrationSuccessful = true;

    if (registrationSuccessful) {
        resolve("Student registration successful!");
    } else {
        reject("Student registration failed!");
    }

});

// Handle successful registration
registration.then(function (message) {
    console.log(message);
})

// Handle failed registration
.catch(function (error) {
    console.log(error);
});
