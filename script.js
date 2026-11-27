// ===============================
// CALCULATOR VARIABLES
// ===============================

let expression = "";

let showingLyrics = false;


// Get HTML elements

const display =
    document.getElementById("displayText");

const song =
    document.getElementById("song");


// ===============================
// LYRICS
// ===============================

const lyrics = [

    "How can I move on when I'm still in love with you",
    
    "Cause if one day you wake up\nand find that you're missing me",

    "And your heart starts to wonder\nwhere on this Earth I could be",

    "Thinkin' maybe you'll come back\nhere to the place that we'd meet",

    "And you'll see me waiting for you\non the corner of the street",

    "So I'm not moving",


];


// ===============================
// PRESS BUTTON
// ===============================

function press(value) {


    // If lyrics are showing,
    // reset calculator

    if (showingLyrics) {

        showingLyrics = false;

        expression = "";

        display.className = "";

        display.textContent = "0";

    }


    // Add button value

    expression += value;


    // Show on screen

    display.textContent =
        expression;

}


// ===============================
// CLEAR ALL
// ===============================

function clearAll() {


    expression = "";

    showingLyrics = false;


    // Reset screen

    display.className = "";

    display.textContent = "0";


    // Stop song

    song.pause();

    song.currentTime = 0;

}


// ===============================
// DELETE LAST
// ===============================

function deleteLast() {


    // If lyrics are showing

    if (showingLyrics) {

        clearAll();

        return;

    }


    // Remove last character

    expression =
        expression.slice(0, -1);


    // Update screen

    if (expression === "") {

        display.textContent = "0";

    }

    else {

        display.textContent =
            expression;

    }

}


// ===============================
// CALCULATE
// ===============================

function calculate() {


    // =================================
    // SECRET SONG TRIGGER
    // 2 + 2 =
    // =================================

    if (expression === "2+2") {

        playSong();

        return;

    }


    // Empty calculator

    if (expression === "") {

        display.textContent = "0";

        return;

    }


    // Normal calculation

    try {


        let calculation =
            expression.replace(
                /%/g,
                "/100"
            );


        let result =
            Function(
                '"use strict"; return (' +
                calculation +
                ')'
            )();


        // Check result

        if (Number.isFinite(result)) {

            display.textContent =
                result;

            expression =
                String(result);

        }

        else {

            display.textContent =
                "Error";

        }


    }

    catch (error) {

        display.textContent =
            "Error";

        console.log(error);

    }

}


// ===============================
// PLAY SONG
// ===============================

function playSong() {


    showingLyrics = true;

    expression = "";


    // Change display to lyrics

    display.className =
        "lyrics";


    // Restart song

    song.currentTime = 0;


    // Play song

    song.play()
        .then(function () {

            console.log(
                "Song is playing!"
            );

        })

        .catch(function (error) {

            console.log(
                "Song could not play:",
                error
            );

        });


    // Start lyrics

    showLyrics(0);

}


// ===============================
// SHOW LYRICS
// ===============================

function showLyrics(index) {


    // Stop if calculator
    // was reset

    if (!showingLyrics) {

        return;

    }


    // Finished all lyrics

    if (index >= lyrics.length) {

        display.textContent =
            "♪ I'm not moving ♪";

        return;

    }


    // Show current lyric

    display.textContent =
        lyrics[index];


    // =============================
    // WAIT BEFORE NEXT LYRIC
    // =============================

    setTimeout(function () {


        if (!showingLyrics) {

            return;

        }


        // Get calculator screen

        const screen =
            document.querySelector(
                ".display"
            );


        // Remove previous animation

        screen.classList.remove(
            "blink"
        );


        // Force browser to restart
        // the animation

        void screen.offsetWidth;


        // Start blinking

        screen.classList.add(
            "blink"
        );


        // =============================
        // AFTER BLINK
        // SHOW NEXT LYRIC
        // =============================

        setTimeout(function () {


            if (!showingLyrics) {

                return;

            }


            screen.classList.remove(
                "blink"
            );


            showLyrics(
                index + 1
            );


        }, 700);


    }, 4000);

}


// ===============================
// KEYBOARD SUPPORT
// ===============================

document.addEventListener(
    "keydown",
    function (event) {


        const key =
            event.key;


        // Numbers

        if (
            key >= "0" &&
            key <= "9"
        ) {

            press(key);

        }


        // Operators

        else if (
            key === "+" ||
            key === "-" ||
            key === "*" ||
            key === "/" ||
            key === "." ||
            key === "%"
        ) {

            press(key);

        }


        // Enter / Equals

        else if (
            key === "Enter" ||
            key === "="
        ) {

            calculate();

        }


        // Backspace

        else if (
            key === "Backspace"
        ) {

            deleteLast();

        }


        // Escape

        else if (
            key === "Escape"
        ) {

            clearAll();

        }

    }
);