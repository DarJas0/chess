const board = document.getElementById("chessboard");

for (let i = 0; i < 64; i++){
    const square = document.createElement("div");
    square.classList.add("square");

    const row = Math.floor(i / 8);
    const column = i % 8;

    if ((row+column) % 2 == 0) {
        square.classList.add("white-square");
    } else {
        square.classList.add("black-square");
    }

    board.appendChild(square);
}