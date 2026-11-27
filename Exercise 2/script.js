
function processStudent(name, callback) {

    console.log("Student Name: " + name);

    // Execute the callback
    callback();
}

// Calling the function
processStudent("Mohamed Garane Ahmed", function () {
    console.log("Student information processed successfully!");
});
