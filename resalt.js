//javascript code for displaying quiz results
let result = JSON.parse(localStorage.getItem("quizResult"));

if (result) {

    let total = result.total;
    let correct = result.correct;
    let wrong = total - correct;

    let percent = Math.round((correct / total) * 100);

    document.getElementById("percent").textContent =
        percent + "%";

    document.getElementById("resultText").textContent =
        "Siz " + total + " ta savoldan " +
        correct + " tasiga to'g'ri javob berdingiz!";

    document.getElementById("correctCount").textContent =
        correct;

    document.getElementById("wrongCount").textContent =
        wrong;

    document.getElementById("finalScore").textContent =
        (correct * 10) + " / " + (total * 10) + " ball";

    if (percent >= 80) {
        document.getElementById("comment").textContent =
            "Juda yaxshi natija!";
    }
    else if (percent >= 60) {
        document.getElementById("comment").textContent =
            "Yaxshi natija!";
    }
    else if (percent >= 40) {
        document.getElementById("comment").textContent =
            "Yana mashq qiling!";
    }
    else {
        document.getElementById("comment").textContent =
            "Ko'proq mashq qilishingiz kerak!";
    }

} else {

    document.getElementById("resultText").textContent =
        "Test natijasi topilmadi!";

}