console.log("test")

//input username
let userName;
function getInputValue() {
    // Select the input element and get its value
    userName = document.getElementById("myInput").value;

    // Display the value
    console.log("Input Value: " + userName);

    
}

//fetch user data
async function fetchUserData() {
    const url = `https://api.github.com/users/${userName}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();

        // Display the fetched data in the console
        console.log(data);

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
