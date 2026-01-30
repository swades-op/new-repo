
let winner = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

const temp_array= new Array(9).fill("E");
let turn="O";
let count=0;
   function checkwinner(){
             for(let [index0,index1,index2]of winner){
              if( temp_array[index0]!='E'&&temp_array[index0]===temp_array[index1] &&temp_array[index1]===temp_array[index2]){
                     return 1;
              }
             }
              return 0;
   }
   const print=(e)=>{
       const targetNode=e.target;
       if(temp_array[targetNode.id]==="E"){
              count++;
         if(turn ==="O"){
        targetNode.innerHTML="O";
        temp_array[targetNode.id]="O"
        if(checkwinner()){
              document.getElementById("winningmessage").innerHTML=" The winner is O";
              cell.removeEventListener('click',print);
              return;
        }
        turn="X";
       }
       else{
        targetNode.innerHTML="X";
        temp_array[targetNode.id]="X"
        if(checkwinner()){
               document.getElementById("winningmessage").innerHTML=" The winner is X";
               cell.removeEventListener('click',print);
               return ;
        }
        turn="O";
       }
       if(count===9){
              document.getElementById("winningmessage").innerHTML=" match is draw";
              turn="O";
       return; 
       }
       
     }
};
const refresh=document.getElementById("refresh");
refresh.addEventListener('click',()=>{
 const box=document.getElementsByClassName('box')
       Array.from(box).forEach((value)=>{
              value.innerHTML="";
       })
       temp_array.fill("E");
       turn="O";
       count=0;
       cell.addEventListener('click',print);
       document.getElementById("winningmessage").innerHTML="";
})
const cell=document.querySelector(".cell");
cell.addEventListener('click',print);

