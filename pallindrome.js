function isPallindrome(str)
{
    const cleaned=str.toLowerCase().replace(/[a-z0-9]/g,'');
    const reversed=cleaned.split('').reverse().join('');
    return cleaned===reversed;
}
console.log(isPallindrome("agaGA"));