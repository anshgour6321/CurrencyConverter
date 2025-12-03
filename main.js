let user=0;
let comp=0;
let arr=["rock","paper","scis"];

function reset(){
   let hint=Math.floor(Math.random()*3);
   console.log(arr[hint]);
   return hint;
}

let hint= reset();


function playgame(choice){
    if(choice==0){
          if(arr[hint]=="rock"){
      document.getElementById("outcome").innerText="draw";
   }  else if(arr[hint]=="paper"){
       document.getElementById("outcome").innerText="you lose";
      comp++;
      document.getElementById("comp").innerText=comp;
   }else if(arr[hint]=="scis"){
      document.getElementById("outcome").innerText="you win";
      user++;
      document.getElementById("user").innerText=user;
   }
} else if(choice==1){
 if(arr[hint]=="rock"){
      document.getElementById("outcome").innerText="you win";
        user++;
        document.getElementById("user").innerText=user;
   }  else if(arr[hint]=="paper"){
       document.getElementById("outcome").innerText="draw";
   }else if(arr[hint]=="scis"){
      document.getElementById("outcome").innerText="you lose";
     comp++;
      document.getElementById("comp").innerText=comp;
   }
}else if(choice==2){
 if(arr[hint]=="rock"){
      document.getElementById("outcome").innerText="you lose";
       comp++;
      document.getElementById("comp").innerText=comp;
   }  else if(arr[hint]=="paper"){
       document.getElementById("outcome").innerText="you win";
      user++;
      document.getElementById("user").innerText=user;
   }else if(arr[hint]=="scis"){
      document.getElementById("outcome").innerText="draw";
   }
}
hint= reset();
console.log(hint);
}


let rock=document.getElementById("rock");
rock.addEventListener("click",function(){
  playgame(0);
});

let paper=document.getElementById("paper");
paper.addEventListener("click",function(){
   

   playgame(1);
});
let scissor=document.getElementById("scis");
scissor.addEventListener("click",function(){
   

   playgame(2);
});


