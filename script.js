// 1. JavaScript Object (JS memory mein parse hota hai)
const userProfile = {
    id: 101,
    name: "Hatesh Lakhani",
    role: "Software Engineer",
    skills: ["JavaScript", "React", "Node.js", "Java"],
    experience: 1,
    isActive: true,
    address: {
        city: "Karachi",
        state: "Sindh",
        country: "Pakistan"
    }
};

// 2. JSON.stringify() -> Object to JSON String
// Used when saving to LocalStorage or sending to Server
const jsonString = JSON.stringify(userProfile);

console.log("--- JSON String (Text Format) ---");
console.log(jsonString);

// 3. JSON.parse() -> JSON String to JavaScript Object
// Used when retrieving data from LocalStorage or Server response
const receivedData = '{"id":202, "name":"Ali", "role":"Designer"}';
const parsedObject = JSON.parse(receivedData);

console.log("\n--- Parsed Object (JS Format) ---");
console.log(parsedObject.id);
console.log(parsedObject.name);
console.log(parsedObject.role);

// 4. Practical Use Case: LocalStorage

// Saving to LocalStorage (Object to string)
localStorage.setItem("user_data", JSON.stringify(userProfile));

// Getting from LocalStorage (String to object)
const storedData = localStorage.getItem("user_data");
if (storedData) {
    const finalUser = JSON.parse(storedData);
    console.log("\n--- Data recovered from LocalStorage ---");
    console.log("Welcome back, " + finalUser.name);
}

// 5. Practical Use Case: Fetching JSON from a Real API
async function getExternalData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await response.json(); // .json() method parses the JSON string into a JavaScript object

        console.log("\n--- Real API Data (JSON) ---");
        console.log(data);
        console.log(`User from API: ${data.name} (Email: ${data.email})`);
    } catch (error) {
        console.log("API Fetch failed:", error);
    }
}

getExternalData();