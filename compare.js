//loose equality
console.log(5 == "5");

const userInput = "18";

if (userInput == 18) {
    console.log("Umurnya 18");
}

//strict equality
console.log(5 === "5");

const student = {
    id: 101,
    name: "Andi"
};

const searchId = "101";

if (student.id === searchId) {
    console.log("Mahasiswa ditemukan");
}