// query for buttons
const tooType = document.querySelector("#tool-type");
const clear = document.querySelector("#clear-btn");
const board = document.querySelector("#board");
const ctx = board.getContext("2d");
const redBtn = document.querySelector("#red-btn");
const color = document.querySelector("#color-picker");
const size = document.querySelector("#size-slider");
const replay = document.querySelector("#replay-btn");

// context window style
ctx.strokeStyle = color.value;
ctx.lineWidth = size.value;

// just a fun button for now
redBtn.addEventListener("click", ()=>{
    ctx.strokeStyle = "Red";
    tooType.textContent = " Tool : red pen";
})
// setting board
let isDrawing = false;
let actions = [];
let savedJson = "";

// setting connection via rest
const socket = new WebSocket("ws://127.0.0.1:8000/ws");
socket.addEventListener("message", (event) => {
    const action = JSON.parse(event.data);
    if (action.type === "start") {
        ctx.strokeStyle = action.color;
        ctx.lineWidth = action.size;
        ctx.beginPath();
        ctx.moveTo(action.x, action.y);
    } else if (action.type === "draw") {
        ctx.lineTo(action.x, action.y);
        ctx.stroke();
    }
});

// its the mousedown moment sketching starts
board.addEventListener("mousedown", (e)=> {
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX,e.offsetY);
    const action = {
        type : "start",
        x : e.offsetX,
        y : e.offsetY,
        color : ctx.strokeStyle,
        size : ctx.lineWidth,
    };
    actions.push(action);
    socket.send(JSON.stringify(action));

});
// its the mousemove the pixels starts to appear
board.addEventListener("mousemove", (e)=> {
    if (!isDrawing) return;
    ctx.lineTo(e.offsetX,e.offsetY);
    ctx.stroke();
    const action = {
        type : "draw",
        x : e.offsetX,
        y : e.offsetY,
    };
    actions.push(action);
    socket.send(JSON.stringify(action));
})

// drawing stops
board.addEventListener("mouseup", ()=>{
    isDrawing = false;
    console.log(JSON.stringify(actions));
    savedJson = JSON.stringify(actions);
    console.log(savedJson);
});

 // replay button working
const savedReplay = (jsonString)=>{
    if(!jsonString) return;
    const parsedActions = JSON.parse(jsonString);
    for( const pAction of parsedActions){
        if(pAction.type === "start"){
            ctx.strokeStyle = pAction.color;
            ctx.lineWidth = pAction.size;
            ctx.beginPath;
            ctx.moveTo(pAction.x , pAction.y);
        }
        else if (pAction.type === "draw"){
            ctx.lineTo(pAction.x , pAction.y);
            ctx.stroke()
        }
    }
};
board.addEventListener("mouseleave", ()=>{
    isDrawing = false;
});
color.addEventListener("input", ()=>{
    ctx.strokeStyle = color.value;
    tooType.textContent = `tool : ${color.value}`; 
});
size.addEventListener("input", ()=>{
    ctx.lineWidth = size.value;
});

clear.addEventListener("click", ()=> {
    ctx.clearRect(0, 0, board.width, board.height);
    actions = [];
    console.log("board cleared");
});
replay.addEventListener("click", ()=> {
    ctx.clearRect(0, 0, board.width, board.height);
    savedReplay(savedJson);

})
