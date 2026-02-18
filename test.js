console.log("Running tests...");

// simple test example
const result = 2 + 2;

if (result === 4) {
    console.log("Tests passed ✅");
    process.exit(0);
} else {
    console.log("Tests failed ❌");
    process.exit(1);
}
