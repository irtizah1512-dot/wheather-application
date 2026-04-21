const btnRoll = document.getElementById('btn--roll');
const restart = document.getElementById('restart');
const btnHold = document.getElementById('btnHold');
const dice = document.getElementById('dice');
const current0 = document.getElementById('current--0');
const score0 = document.getElementById('score--0');



// score ka ak variable banay ha 
let currentScore = 0;
let totalScore =0;


let currentPlayer = 0;

btnRoll.addEventListener('click', () =>{
  //  console.log('btnRoll')
let randomNumber = Math.trunc(Math.random()*6+1);
console.log(randomNumber)


if (randomNumber == 1) {

dice.src = `dice-${randomNumber}.png` // roldice ka imageb aa raha ha 

// aasay bhi km kr saktay ha if else ka 
// if(currentPlayer == 0){
//   currentPlayer = 1;
// }
// else{
//   currentPlayer =0 
// }
// }
// ya aasay bhi kr saktay ha 
// currentPlayer == 0 ? currentPlayer = 1 : currentPlayer = 0; 
// ya short tarika ha if else ka kam ka 
 
  document.querySelector(`.player--${currentPlayer}`).classList.remove('player--active')
 currentScore = 0 ;
 document.getElementById(`current--${currentPlayer}`).innerText = currentScore;
 currentPlayer = currentPlayer == 0 ? 1 : 0

 document.querySelector(`.player--${currentPlayer}`).classList.add('player--active');

}


else{
dice.classList.remove('hidden') // to remove class from any html tag 
dice.src = `dice-${randomNumber}.png` // roldice ka imageb aa raha ha 


// random number current score ma add ho raha ha 
currentScore = currentScore + randomNumber
document.getElementById(`current--${currentPlayer}`).innerText = currentScore;
}


});
 
// hold bht ka kam ho raha ha 
btnHold.addEventListener('click', () =>{
    // current score total score ma add ho raha ha 
    totalScore = totalScore + currentScore
    score0.innerText = totalScore

    // hold ka bad curren6t score ke value 0 ho rahi ha 
    currentScore = 0;
    current0.innerText = currentScore



 
  document.querySelector(`.player--${currentPlayer}`).classList.remove('player--active')
 currentScore = 0 ;
 document.getElementById(`current--${currentPlayer}`).innerText = currentScore;
 currentPlayer = currentPlayer == 0 ? 1 : 0

 document.querySelector(`.player--${currentPlayer}`).classList.add('player--active');

});