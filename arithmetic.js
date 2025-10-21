"use strict";

let allwords = [];
let total = 0;

window.addEventListener("load", addListener);

function addListener()
{
    document.getElementById("btnenter").addEventListener("click", enterinfo);
    document.getElementById("btnclearwords").addEventListener("click", clearlist);
}

function showords() 
{
    let wordlist = document.getElementById("cmbwordlist");
    wordlist.innerHTML = "";
    for(let i = 0; i<allwords.length; i++) 
	{
        let option = document.createElement("option"); /*creates the option element*/
        option.textContent = allwords[i];

        wordlist.appendChild(option);  /* adds dropdown input to list*/
    }
}

function enterinfo()
 {
    let numentelement = document.getElementById("options");/*gets dropdown value*/
    let numenter = numentelement.value;
    let items = numentelement.value;
    let money = 0;
	let itemult = document.createElement("itemult");
    let wordented = document.getElementById("wordenter");/*gets number input value*/
	itemult = wordented.value;
	
    switch(items)/*determines items value*/
	{
        case "Slice of cake":
            money = 4;
			money = money * itemult; /*multiplys cost of singlar item by amount ordered*/
            break;
        case "Chocolate bar":
            money = 1.50;
			money = money * itemult;
            break;
        case "Lolipop":
            money = 1.00;
			money = money * itemult;
            break;
        case "Cotton candy":
            money = 2;
			money = money * itemult;
            break;
		case "Sourpatch kids":
			money =2;
			money = money * itemult;
			break;
        default:
            alert("wrong");
            break;
    }

    

    if (numenter !== "" || itemult !== 0) 
	{
        allwords.push(numenter);
        numentelement.value = "";
        numentelement.focus();
		total += money;/*adds cost of recenly purchased item to total*/
		total += 2.99;
		document.getElementById("recipt").textContent = "Your total including a $2.99 shipping tax is $" + total;
        showords();
    }
    else 
	{
       alert("select a item with the amount shown");
       document.getElementById("wordenter").focus();
    }
}

function clearlist() 
{
    allwords = [];
    showords();
    document.getElementById("wordenter").value = "";/*clears order list*/
    document.getElementById("recipt").textContent = "";
	document.getElementById("wordenter").focus();
}