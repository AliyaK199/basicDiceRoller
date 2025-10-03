function roll_dice() {
    const num_dice = document.getElementById("numDice").value;
    const result= document.getElementById("result");
    const diceImage = document.getElementById("diceImage");
    const value = [];
    const images = [];

    for(let i = 0; i < num_dice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        value.push(roll);
        images.push(`<img src="image/${roll}.png" alt="Dice ${roll}">`);
        
    }
    result.textContent= `dice: ${value.join(", ")}`;  
    diceImage.innerHTML = images.join(" ");
}