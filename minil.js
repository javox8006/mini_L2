// 1. Question klassi

class Question {

    constructor(question, options, correct) {

        this.question = question;
        this.options = options;
        this.correct = correct;

    }

    checkAnswer(index) {

        return this.correct === index;

    }

}


// 2. Quiz klassi

class Quiz {

    constructor(questions) {

        this.questions = questions;
        this.currentIndex = 0;
        this.correctCount = 0;

    }


    // Savolni ekranga chiqarish

    showQuestion() {

        let current = this.questions[this.currentIndex];

        document.getElementById("question").textContent =
            current.question;

        document.getElementById("questionNumber").textContent =
            (this.currentIndex + 1) + "-savol / " +
            this.questions.length;


        // Progress bar

        let progress = (this.currentIndex + 1) /
            this.questions.length * 100;

        document.getElementById("progressBar").style.width =
            progress + "%";


        // Eski variantlarni tozalash

        let options = document.getElementById("options");

        options.innerHTML = "";

        document.getElementById("message").textContent = "";


        // Keyingi tugmasini sozlash

        let nextBtn = document.getElementById("nextBtn");

        nextBtn.disabled = true;

        if (this.currentIndex === this.questions.length - 1) {

            nextBtn.textContent = "Testni yakunlash";

        } else {

            nextBtn.textContent = "Keyingi savol →";

        }


        // Javob variantlarini chiqarish

        let letters = ["A", "B", "C", "D"];

        for (let i = 0; i < current.options.length; i++) {

            let button = document.createElement("button");

            button.className = "option";

            button.textContent =
                letters[i] + ". " + current.options[i];

            button.onclick = () => {

                this.selectAnswer(i);

            };

            options.appendChild(button);

        }

    }


    // Javobni tekshirish

    selectAnswer(index) {

        let current = this.questions[this.currentIndex];

        let buttons = document.querySelectorAll(".option");

        let message = document.getElementById("message");


        if (current.checkAnswer(index)) {

            this.correctCount++;

            message.textContent = "To'g'ri javob! +10 ball";

            message.style.color = "#4ade80";

        } else {

            buttons[index].classList.add("wrong");

            message.textContent = "Noto'g'ri javob!";

            message.style.color = "#f87171";

        }


        // To'g'ri javobni yashil qilish

        buttons[current.correct].classList.add("correct");


        // Variantlarni bloklash

        for (let i = 0; i < buttons.length; i++) {

            buttons[i].disabled = true;

        }


        // Ballni chiqarish

        document.getElementById("score").textContent =
            this.correctCount * 10 + " ball";


        // Keyingi tugmasini faollashtirish

        document.getElementById("nextBtn").disabled = false;

    }


    // Keyingi savolga o'tish

    nextQuestion() {

        this.currentIndex++;

        if (this.currentIndex < this.questions.length) {

            this.showQuestion();

        } else {

            this.showResult();

        }

    }


    // Natijalarni saqlash va sahifani almashtirish

    showResult() {

        let result = {

            total: this.questions.length,

            correct: this.correctCount

        };

        localStorage.setItem(
            "quizResult",
            JSON.stringify(result)
        );

        window.location.href = "resalt.html";

    }

}


// 3. JSON faylidan ma'lumotlarni olish

fetch("questions.json")

    .then(response => {

        if (!response.ok) {
            throw new Error("JSON fayli topilmadi");
        }

        return response.json();

    })

    .then(data => {

        let questions = [];

        for (let i = 0; i < data.length; i++) {

            let question = new Question(


                data[i].question,
                data[i].options,
                data[i].correct

            );

            questions.push(question);

        }

        if (questions.length === 0) {
            throw new Error("Savollar mavjud emas");
        }


        // Quiz obyektini yaratish

        let quiz = new Quiz(questions);


        // Birinchi savolni chiqarish

        quiz.showQuestion();


        // Keyingi tugmasi

        document.getElementById("nextBtn").onclick = () => {

            quiz.nextQuestion();

        };

    })

    .catch(error => {

        document.getElementById("message").textContent =
            "JSON faylini yuklashda xatolik!";

        console.log(error);

    });
