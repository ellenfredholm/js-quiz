//för att spara alla svar och sedan för att hämta/generera listan:
const resultList = document.querySelector('#result-list');
const allResults = [];

//De rätta svaren på frågorna:
const theCorrectAnswers = {
    q1: "B",
    q2: "B",
    q3: "B",
    q4: "A", 
    q5: ["A", "C", "D"], //flera rätta svar, blir en array
    q6: "A",
    q7: "B",
    q8: "D",
    q9: "D",
    q10: "B"
}

//funktionen för att generera resultat och presentera dem
const renderResults = (answer) => {
    resultList.innerHTML = "";
    let countCorrect = 0; //till att räkna hur många rätta svar, start från 0
    const totalQuestions = Object.keys(theCorrectAnswers).length; //object.keys()-metod för att ta objekten och returnera en array med .length räkna dom (hur många)

        //for (key in object).(loopar genom objektet med de rätta svaren)
        for (let key in theCorrectAnswers) {
            const userAnswer = answer[key];
            const correctAnswer = theCorrectAnswers[key];
            let li = document.createElement('li');
            let resultText = "";


            //multiple-choice. mha for-loop som räknar och kollar om de rätta svaren finns med .includes
            if (key === "q5") {

                let correctQ5 = 0; //räkna hur många rätta svar som checkas i
                
                for (let i = 0; i < userAnswer.length; i++) {
                    if (correctAnswer.includes(userAnswer[i])) {
                        correctQ5++;
                    }
                }

                 //kollar att alla rätta svar har checkats i samt att inte alla är icheckade (så att man inte kan checka i alla och ändå få rätt)
                if (correctQ5 === correctAnswer.length && userAnswer.length === correctAnswer.length) {
                    resultText = " (Rätt svar)";
                    countCorrect++; //räknar rätta svar
                } else {
                    resultText = " (Fel svar)";
                }

                li.innerText = `${userAnswer}` + resultText;

            } else {

            //true or false radios. text bredvid svaren för att visa vilka som var rätt/fel svar 

            if (userAnswer === correctAnswer) {
                resultText = " (Rätt svar)";
                countCorrect++; //räknar rätta svar
            } else {
                resultText = " (Fel svar)";
            }

            li.innerText = `${userAnswer}` + resultText;

            }   

            resultList.append(li);
            
        }
    //Det sista för att räkna ut procenten: (displayOutcome ligger utanför) och presentera resultat

    const percentOutcome = (countCorrect / totalQuestions) * 100; //antal rätt / totalt antal frågor
    displayOutcome.innerHTML = "";
    const message = document.createElement('span');

    //villkor för  procent:

    if (percentOutcome >= 75) {
        icon.innerText = "sentiment_very_satisfied";
        icon.style.color = "#0baf23ff";
        message.innerText = "WOW, superbra jobbat!"
    } else if (percentOutcome >= 50) {
        icon.innerText = "sentiment_content";
        icon.style.color = "#d7d71aff";
        message.innerText = "Bra jobbat."
    } else {
        icon.innerText = "sentiment_very_dissatisfied";
        icon.style.color = "#da1212ff";
        message.innerText = "Du behöver nog öva lite..."
    }

    displayOutcome.append(icon, message);

}

const displayOutcome = document.querySelector('#display-result');
const icon = document.createElement('i');
icon.className = "material-symbols-outlined";


//Sisa resultat
const resultsBtn = document.querySelector('#results-btn');

resultsBtn.addEventListener("click", () => {
    
    //Inputvärden
    const userName = document.querySelector('#user-name').value;

    const q1 = document.querySelector('[name=q1]:checked').value;
    const q2 = document.querySelector('[name=q2]:checked').value;
    const q3 = document.querySelector('[name=q3]:checked').value;
    const q4 = document.querySelector('[name=q4]:checked').value;
    
    //måste loopa/kolla igenom alla val av checkboxar. array.from gör array med dom och .map kollar varje inputs (checkbox) value. 
    // Annars tar den bara första checkboxen
    const q5 = Array.from(document.querySelectorAll('[name=q5]:checked')).map(input => input.value); 

    const q6 = document.querySelector('[name=q6]:checked').value;
    const q7 = document.querySelector('[name=q7]:checked').value;
    const q8 = document.querySelector('[name=q8]:checked').value;
    const q9 = document.querySelector('[name=q9]:checked').value;
    const q10 = document.querySelector('[name=q10]:checked').value;

    if (!userName) {
        alert("Vänligen fyll i ditt namn.");
        return;
    }

    const answer = {
        name: userName,
        q1,
        q2,
        q3,
        q4,
        q5, //multiple choice. 
        q6,
        q7,
        q8,
        q9,
        q10
    }

    allResults.length = 0; //"rensar" så man inte kan få ut listaefterlistaefterlista
    allResults.push(answer);

    renderResults(answer);

    //Transition för resultaten
    resultList.classList.toggle('showing');
    displayOutcome.classList.toggle('showing');

})

//Ändra tema-knapp
const changeThemeBtn = document.querySelector('#change-theme');
const themeIcon = document.querySelector('#theme-icon');


changeThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle('dark-mode');
    
    //För alla main-containrar
    const mainContainer = document.querySelectorAll('.main-quiz-container');
    mainContainer.forEach(container => {
        container.classList.toggle('dark-mode');
    })

    //För alla knappar
    const allButtons = document.querySelectorAll('.next-button');
    allButtons.forEach(buttons => {
        buttons.classList.toggle('dark-mode');
    })

    //För menyn
    const navMenu = document.querySelectorAll('.dropdown-nav');
    navMenu.forEach(navi => {
        navi.classList.toggle('dark-mode');
        navi.querySelectorAll('.dropdown-content a').forEach(navItem => {
        navItem.classList.toggle('dark-mode');
    })
    })

    //Göra darkmode-knappen till lightmode-knapp när den klickas
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.innerText = "light_mode";
    } else {
        themeIcon.innerText = "dark_mode";
    }
    
    
})
