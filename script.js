let numSecret;
console.log(numSecret);
let tentativas;

function iniciarJogo() {
    numSecret = parseInt(Math.floor(Math.random() * 10) + 1);
    console.log(numSecret);
    tentativas = 0;
    document.getElementById('img1a').innerHTML = "";
}


function jogoSecreto() {
    let palpite = parseInt(document.getElementById('palpite').value);
    let img1a = document.getElementById('img1a');

    tentativas ++;

    if(numSecret === palpite) {
        document.getElementById('msg').innerText = "Acertou mizeravi, você usou " + tentativas + " tentativas!";
        img1a.innerHTML = '<img class="img1" src="https://static.vecteezy.com/ti/vetor-gratis/p1/3380929-desenho-em-linha-continua-do-vencedor-segurando-e-levantando-o-trofeu-de-campeao-vetor.jpg">';
    } else if(numSecret > palpite) {
        document.getElementById('msg').innerText = "O número secreto é maior que " + palpite + " 😜.";
        img1a.innerHTML = '<img class="img1" src="https://png.pngtree.com/png-vector/20250112/ourmid/pngtree-index-fingers-pointing-up-showing-upwards-png-image_15159333.png">';
    } else {
        document.getElementById('msg').innerText = " O número secreto é menor que " + palpite + "😁.";
        img1a.innerHTML = '<img class="img1" src="https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f447.png">';
    }

}

window.onload = iniciarJogo();