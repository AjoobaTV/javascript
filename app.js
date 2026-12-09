//addition
let a=12;
let b=23;
let sum=a+b;
 console.log("the sum is :",sum);

 //reverse
 let str="hello";
 let reverse="";
 for(i=str.length-1; i>=0 ;i--)
 { reverse=reverse+str[i];}
 console.log("original string",str);
 console.log("reversed",reverse)
//palindrome
 let stri ="madam";
 let reversed ="";
 
 for(i=stri.length-1 ; i>=0 ;i--)
 {
    reversed=reversed+stri[i]
 }
 if(stri === reversed)
 {
    console.log("string is palindrome")

 }
 else 
 {
    console.log("string not palindrome")
 }


 function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));