let box=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container")
let msg=document.querySelector("#msg")

let turn0=true;
let count=0

const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]
const resetGame=()=>{
    turn0=true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");

}
box.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("Box was clicked");
        if(turn0){
            box.innerText="O";
            box.classList.add("o-color");
            turn0=false;
        }
        else{
            box.innerText="X";
            box.classList.add("x-color");
            turn0=true;
        }
        box.disabled=true;
        count++;

        checkWinner()
    });
});

const showDraw = () => {
    msg.innerText = " Match Draw! Try Again.";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes=()=>{
    for(let boxes of box){
        boxes.disabled=true;
    }
}

const enableBoxes=()=>{
    for(let boxes of box){
        boxes.disabled=false;
        boxes.innerText="";
        boxes.classList.remove("x-color");
        boxes.classList.remove("o-color");
    }
}
const showWinner=(winner)=>{
    msg.innerText=`Congratulations, The Winner Is ${winner}.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner=()=>{
    for(let patterns of winPattern){
        let post1val=box[patterns[0]].innerText;
        let post2val=box[patterns[1]].innerText;
        let post3val=box[patterns[2]].innerText;
        if(post1val!==""&&post2val!==""&&post3val!==""){
            if(post1val===post2val&&post2val===post3val){
                console.log("winner is",post1val)
                showWinner(post1val);
                return;
            }
        }
    }
    if(count===9){
        showDraw();
    }
}
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);