function desabilitarOptions(nomeQuestao) {
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => {
        if (!option.checked) {
            option.disabled = true;
        }
    })
}

function playSound() {
    const clickSound = document.getElementById('selecionaSom');
    clickSound.play();
}

function submitQuiz() {
    let respostasCorretas = {
        q1: 'B',
        q2: 'D',
        q3: 'A',
        q4: 'B',
        q5: 'C',
        q6: 'B',
        q7: 'D',
        q8: 'B',
        q9: 'D',
        q10: 'B'
    }

    const form = document.getElementById('quiz-form');
    let score = 0;

    for (key in respostasCorretas) {
        let respostaUsuario = form.elements[key].value;
        if (respostaUsuario === respostasCorretas[key]) {
            score++;
        }
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas.`;

        if (score===0 || score===1 || score===2 || score===3 || score===4 ) {
        resultado.innerHTML += `<br>Você é católico mesmo ? Estude mais sobre a fé católica!`;
        document.getElementById('perdeuSom');
        perdeuSom.play();
        }
        else if (score===5 || score===6 || score===7) {
        resultado.innerHTML += `<br>Você tem um conhecimento mediano sobre a fé católica, procure saber mais!`;
         document.getElementById('perdeuSom');
        perdeuSom.play();
        }
        else if (score===8 || score===9) {
        resultado.innerHTML += `<br>Quase 100%! Mas você tem um ótimo conhecimento sobre a fé católica!`;
        document.getElementById('venceuSom');
        venceuSom.play();
        }
        else if (score===10) {
        resultado.innerHTML += `<br>Acertou todas! Você é o orgulho da sua paróquia!`;
        document.getElementById('venceuSom');
        venceuSom.play();
        document.getElementById('video-container').style.display = 'block'
        }


    // if (score === 10) {
    //     const venceuSom = document.getElementById('venceuSom');
    //     venceuSom.play();
    //     } else {
    //     const perdeuSom = document.getElementById('perdeuSom');
    //     perdeuSom.play();
    //        }
    
    document.getElementById('resetButton').disabled = false;
    document.getElementById('submitButton').disabled = true;
}

function resetQuiz() {
    const form = document.getElementById('quiz-form');
    form.reset();

    let options = document.querySelectorAll('input[type=radio]');
    options.forEach(option => {
        option.disabled = false;
    });

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    document.getElementById('submitButton').disabled = false;
    document.getElementById('resetButton').disabled = true;
}