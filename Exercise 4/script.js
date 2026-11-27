
// Function that returns a Promise
function getStudent() {

    return new Promise(function (resolve) {

        setTimeout(function () {

            const student = {
                name: "Mohamed Garane Ahmed",
                course: "Web Development"
            };

            resolve(student);

        }, 2000);

    });
}

// Async function
async function displayStudent() {

    console.log("Loading student information...");

    // Wait for the Promise
    const student = await getStudent();

    // Display student information
    console.log("Student Name: " + student.name);
    console.log("Course: " + student.course);
}

// Call the function
displayStudent();
