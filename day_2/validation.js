function validateRequiredField(fieldName, value)
{
    if(value===null||value===undefined)
    {
       return `${fieldName} is required`;
    }

    const normalizedValue= typeof value ==="string" ? value.trim() : value;

    if (normalizedValue === "")
    {
        return`${fieldName} cannot be empty`;
    }

    return "ok";
}


console.log(validateRequiredField("Name", null));


console.log(validateRequiredField("Name", ""));

console.log(validateRequiredField("Name", "    "));



console.log(validateRequiredField("Name", "Ajooba"));
console.log(validateRequiredField("Age", "25"));