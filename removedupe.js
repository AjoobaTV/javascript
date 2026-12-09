function removeDuplicate(arr)
{
    return [...new Set(arr)];
}
console.log(removeDuplicate([5,4,3,2,1,7,1,8,2,9,3,9]));