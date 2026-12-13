

const form = document.getElementById("resultForm");


const errorMessage = document.getElementById("errorMessage");


const resultBox = document.getElementById("result");



function calculateGrade(average) {

    if (average >= 80) {
        return "A";
    }
    else if (average >= 70) {
        return "B";
    }
    else if (average >= 60) {
        return "C";
    }
    else if (average >= 50) {
        return "D";
    }
    else {
        return "F";
    }

}



form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("learnerName").value.trim();


    const mark1 = Number(document.getElementById("module1").value);
    const mark2 = Number(document.getElementById("module2").value);
    const mark3 = Number(document.getElementById("module3").value);


    if (name === "") {

        errorMessage.textContent = "Please enter learner name.";
        resultBox.style.display = "none";
        return;

    }

    if (
        document.getElementById("module1").value === "" ||
        document.getElementById("module2").value === "" ||
        document.getElementById("module3").value === "" ||
        !Number.isFinite(mark1) ||
        !Number.isFinite(mark2) ||
        !Number.isFinite(mark3) ||
        !Number.isInteger(mark1) ||
        !Number.isInteger(mark2) ||
        !Number.isInteger(mark3) ||
        mark1 < 0 || mark1 > 100 ||
        mark2 < 0 || mark2 > 100 ||
        mark3 < 0 || mark3 > 100
    ) {

        errorMessage.textContent =
            "Invalid marks! Please enter marks between 0 and 100.";

        resultBox.style.display = "none";
        return;

    }


    const total = mark1 + mark2 + mark3;


    const average = total / 3;


    
    const grade = calculateGrade(average);

    document.getElementById("displayName").textContent = name;

    document.getElementById("total").textContent =
        total + " / 300";

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("grade").textContent = grade;


    
    errorMessage.textContent = "";

    resultBox.style.display = "block";

});
