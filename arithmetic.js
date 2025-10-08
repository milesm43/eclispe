window.addEventListener("load",addListener);
allwords = [];
wordlength = 0;

function addListener()
{
	 document.getElementById("btnenter").addEventListener("click",enterinfo);
	 document.getElementById("btnclearwords").addEventListener("click",clearlist);
	 
}
function showords()
{
	wordlist = document.getElementById("cmbwordlist")
	wordlist.innerHTML = ""; /*clears list befor repopulating*/
	wordlen = allwords.length;
	
	for(i=0; i<=wordlen-1; i++)
	{
		li = document.createElement("li");
		li.textContent = allwords[i];
		wordlist.appendChild(li);
	}
}
function enterinfo()
{
	numentelement = document.getElementById("wordenter");
	numenter = numentelement.value;
	item  = document.createElement("items")
	item
	
	
	if(numenter !== "")
	{
	allwords.push(numenter);
	numentelement.value = "";
	numentelement.focus();
	showords();
	}
	else
	{
		alert("enter a word");
		document.getElementById("wordenter").focus();
	}
}
function clearlist()
{
	for(i=0;i<=wordlen-1; i++)
	{
		allwords.pop();
	}
	enterinfo();
	document.getElementById("wordenter").value = 0;
	document.getElementById("wordenter").focus();
	
}