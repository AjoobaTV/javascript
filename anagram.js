function anagramCheck(str1,str2)
{
    const format=str=>str.toLowerCase().split('').sort().join('');
    return format(str1)===format(str2);
}
console.log(anagramCheck("Listen","Silent"));