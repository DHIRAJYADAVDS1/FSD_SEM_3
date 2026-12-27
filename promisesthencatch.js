const fs = require("fs").promises;

async function writefile() {
    try {
        await fs.writeFile("promises.txt", "Hello Students!");
        console.log("File created and data written successfully.");
        } catch (error) {
        console.error("Error writing file:", error);
    }
}

writeFile();

//read file

async function readFile() {
    try {
        const data = await fs.readFile("promises.txt", "utf-8");
        console.log("File Content:");
        console.log(data);
    } catch (error) {
        console.error("Error:", error);
    }
}
readFile();

//update

async function renameFile() {

}