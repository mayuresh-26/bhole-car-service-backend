const bcrypt = require('bcryptjs');  // Ensure you are using bcrypt or bcryptjs
const storedHash = "$2b$10$5K9IYfBFu29NsyF08wTSK.ccLfb3cws/6b9nI5nJpJP12VoOMqjBK"; // From MongoDB
const enteredPassword = "4321"; // Replace with the password you entered

console.log("Entered Password:", enteredPassword);
console.log("Stored Hash:", storedHash);

bcrypt.compare(enteredPassword, storedHash, (err, result) => {
    if (err) {
        console.error("Error comparing passwords:", err);
    } else if (result) {
        console.log("✅ Password is correct!");
    } else {
        console.log("❌ Password is incorrect!");
    }
});
