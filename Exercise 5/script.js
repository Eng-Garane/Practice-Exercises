
// Async function to fetch users
async function getUsers() {

    try {

        // Fetch data from API
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Check HTTP response
        if (!response.ok) {
            throw new Error("Failed to fetch users: " + response.status);
        }

        // Convert response into JSON
        const users = await response.json();

        // Display users in console
        console.log("Users Information:");

        console.log(users);

    } catch (error) {

        // Handle errors
        console.log("Error:", error.message);

    }

}

// Call the function
getUsers();
