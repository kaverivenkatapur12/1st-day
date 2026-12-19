// let num=123456;
// let reverse=0
// console.log(num)
// while (num > 0) {
//     let digit=num%10;
//     reverse=reverse*10+digit;
//     num=Math.floor(num/10)
    
// }
// console.log("reverse of numb",reverse)

let num=153
let sum=0
let rem=0
let temp=num
while(num!=0){
    rem=num%10;
   sum =sum+rem*rem*rem
   num=Math.floor(num/10)
}
if(sum==temp){
    console.log("AramStrong Number")
}
else{
    console.log("not AramStrong Number")
}