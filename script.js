function showProfile() {

    //variables
    let name = "Tashrif";
    let myScore = 75;
    let highScore = 100;
    let bonus = null;
    let team; // undefined

    //Comparison Opertor
    let isTopScore = myScore == highScore;

    //if /else - Rank
    let rank;
    if (myScore >= 80) {
        rank = "Gold"
    } else if (myScore >= 50) {
        rank = "Silver"
    } else {
        rank = "Bronze"
    }

    // Date  Object -greeting 
    let hour = new Date().getHours();
    let greeeting;
    if (hour < 12) {
        greeeting = "Good Morning";
    } else {
        greeeting = "Good Evening";
    }

    //While loop - Stars
    let stars =  "*";
    let count = + 1;
    while (count < 5) {
        stars = stars + "*";
        count = count + 1;
    }
    

    //String Concatenation - show  on page 
    document.getElementById("name").innerHTML = name;
    document.getElementById("score").innerHTML = myScore + "out of" + highScore;
    document.getElementById("record").innerHTML = isTopScore;
    document.getElementById("rank").innerHTML = rank;
    document.getElementById("greeting").innerHTML = greeeting;
    document.getElementById("stars").innerHTML = stars;
    document.getElementById("bonus").innerHTML = bonus;
    document.getElementById("team").innerHTML = team;
    
}