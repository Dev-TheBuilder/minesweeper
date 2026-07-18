let blocks = document.querySelectorAll(".block");
let flags = document.querySelector("#score");
let msg = document.querySelector("#hidden");
let bloc=[];
let click_cnt = new Array(81).fill(0);
flag_cnt=10;
bomb_cnt=10;
let grid=[];
let matrix=[];
let result = (o) => {
    if(o === 0){
        msg.innerText = "You Lose";
        
    }
    if(o === 1)
        msg.innerText = "You Win!!!";
    
    msg.style.display = 'block';
}

let bombs = () => {
    for(let i=0;i<10;){
        let num = Math.floor(Math.random()*81);
        if(!bloc.includes(num)){
            bloc.push(num);
            i++;
        }
    }
}
let numbered = () => {
    let cnt=0;
    for(let i=0;i<9;i++){
        for(let j=0;j<9;j++){
            //up
            let n=0;
            if(!bloc.includes(cnt)){
            if(i!==0 && j!==0 && j!==8){
                let arr = [cnt-10,cnt-9,cnt-8]
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
            //left
            if(j!==0){
                if(bloc.includes(cnt-1))
                    n++;
            }
            if(j!==8){
                if(bloc.includes(cnt+1))
                    n++;
            }
            //down
            if(i!==8 && j!==0 && j!==8){
                let arr = [cnt+8,cnt+9,cnt+10];
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
            if(j === 0 && i !== 0){
                let arr = [cnt-9,cnt-8];
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
            if(j === 8 && i !== 0){
                let arr = [cnt-10,cnt-9];
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
            if(j === 0 && i !== 8){
                let arr = [cnt+9,cnt+10];
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
            if(j === 8 && i !== 8){
                let arr = [cnt+8,cnt+9];
                for(let e of arr)
                    if(bloc.includes(e))
                        n++;
            }
        }
        else{
            n=-1;
        }
        grid.push(n);
        cnt++;

        }
    }
}
bombs();
numbered();
function cleared(i,j){
    let c = 9*i + j;
    let c1=c+1,j1=j+1;
    while(j>=0){
        if(matrix[i][j] === 0){
            blocks[c].querySelector("img").remove();
            blocks[c].innerText = "";
        }
        else{
            if(matrix[i][j] !== -1){
            blocks[c].querySelector("img").remove();
            blocks[c].innerText = "" + grid[c];
            }
            break;
        }
        j--;
        c--;
    }
    while(j1<9){
        console.log("hii");
        if(matrix[i][j1] === 0){
            blocks[c1].querySelector("img").remove();
            blocks[c1].innerText = "";
        }
        else{
            if(matrix[i][j1] !== -1){
                console.log("hii");
            blocks[c1].querySelector("img").remove();
            blocks[c1].innerText = "" + grid[c1];
            }
            break;
        }
        j1++;
        c1++;
    }
}
let ch = 0;
for(let i=0;i<9;i++){
    matrix[i]=[];
    for(let j=0;j<9;j++){
        matrix[i][j]=grid[ch++];
    }
}
let gameover = false;
function blank(n){
    let i = Math.floor(n/9);
    let i1=i;
    let j = n%9;
    cleared(i,j);
    while(i>0){
    if(i>0){
        if(matrix[--i][j] === 0){
            console.log("hii");
            cleared(i,j);
        }
        else{
            break;
        }
    }  } 
    while(i1<8){
    if(i1<8){
        if(matrix[i1+1][j] === 0){
            console.log("hii");
            cleared(i1,j);
        }
        else{
            break;
        }
    }
    }
}
blocks.forEach((block,index) => {
    block.addEventListener("contextmenu",(e) => {
        if(gameover)
            return;
        e.preventDefault();
        if(click_cnt[index]===1){
            click_cnt[index]=0;
            block.querySelector("img").src = "img/block.jpg";
            flag_cnt++;
            if(bloc.includes(index))
                bomb_cnt++;
            flags.innerText = "" + flag_cnt;
        }
        else{
        block.querySelector("img").src = "img/iconflag.jpeg";
        if(flag_cnt>0)
        flag_cnt--;
        flags.innerText = "" + flag_cnt;
        if(bloc.includes(index))
            bomb_cnt--;
        if(bomb_cnt === 0){
            result(1);
            gameover=true;
        }
        click_cnt[index]=1;
    }
    });
    block.addEventListener("click",() => {
        if(gameover)
            return;
        if(click_cnt[index] === 1){
            click_cnt[index] =0;
            flag_cnt++;
            flags.innerText = "" + flag_cnt;
        }
        if(grid[index] === -1 ){
            block.querySelector("img").src = "img/bomb.jpeg";
            result(0);
            gameover=true;
        }
        if(grid[index] > 0){
            block.querySelector("img").remove();
            block.innerText = grid[index];
        }
        if(grid[index] === 0){
            blank(index);
        }
    });
});

