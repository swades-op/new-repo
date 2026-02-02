// // const ele=document.getElementById("lol");
// // ele.style.backgroundColor="black";

// // /////////////////////////////////////////////
// // const ele2=document.createElement("h1");
// // ele2.textContent="string padle";
// // ele.after(ele2);
// const element=document.getElementById("lol");
// element.addEventListener('dblclick',()=>{
//     element.textContent="i am clicked";
// })
 
//   let obj = {
//     a: 20,
//     coooking: function price(number) {
//       console.log(number);
//     }
//   };

//   obj.coooking(100);


//// function define ways 

//1
// function add(a, b) {
//   return a + b;
// }
// console.log(add(7,9));


// 2
// const subtract = function (a, b) {
//   return a - b;
// };
// console.log(subtract(7,5))


//3
// setTimeout(function () {
//   console.log("Callback");
// }, 6000);
//  name="swades"
// console.log(name());
// class human{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
// }
// class person extends human{
//      constructor(name,age,height,qualifiaction){
//         super(name,age);
//         this.height=height;
//         this.qualifiaction=qualifiaction;
//      }
//      hello(){
//         return this.height;
//      }
// }
// const c1=new person("swades",20,"6'7","b.tech");
//  console.log(c1);
 const obj={
    name:"swades",
    age:20,
    roll:258,
    cls:2
 }
 
 for(let [key,value] of Object.entries(obj)){
        console.log(key,value);
 }