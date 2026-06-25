let mobiles = JSON.parse(localStorage.getItem("farhanMobiles")) || [];


// ADD MOBILE

function addMobile(){

let mobile = {

name: document.getElementById("name").value,

brand: document.getElementById("brand").value,

ram: document.getElementById("ram").value,

storage: document.getElementById("storage").value,

price: document.getElementById("price").value,

condition: document.getElementById("condition").value,

image: document.getElementById("image").value

};


if(mobile.name === "" || mobile.price === ""){

alert("Please enter mobile name and price");

return;

}


mobiles.push(mobile);


saveData();

clearForm();

showMobiles();

}



// SHOW MOBILE


function showMobiles(){


let list=document.getElementById("mobileList");

let search=document.getElementById("search").value.toLowerCase();


list.innerHTML="";


let count=0;


mobiles.forEach((m,index)=>{


if(

m.name.toLowerCase().includes(search)

||

m.brand.toLowerCase().includes(search)

){


count++;


list.innerHTML += `


<div class="card">


<img src="${m.image || 'https://via.placeholder.com/300'}">


<h3>${m.name}</h3>


<p>${m.brand}</p>

<p>${m.ram} RAM</p>

<p>${m.storage}</p>

<p>Condition: ${m.condition}</p>


<p class="price">

Rs. ${m.price}

</p>



<button class="edit" onclick="editMobile(${index})">

EDIT

</button>


<button class="delete" onclick="deleteMobile(${index})">

DELETE

</button>



</div>


`;

}


});


document.getElementById("total").innerHTML=

"Total: " + count;


}



// DELETE


function deleteMobile(index){


mobiles.splice(index,1);


saveData();

showMobiles();


}



// EDIT


function editMobile(index){


let m=mobiles[index];


document.getElementById("name").value=m.name;

document.getElementById("brand").value=m.brand;

document.getElementById("ram").value=m.ram;

document.getElementById("storage").value=m.storage;

document.getElementById("price").value=m.price;

document.getElementById("condition").value=m.condition;

document.getElementById("image").value=m.image;



deleteMobile(index);


}



// CLEAR FORM


function clearForm(){


document.getElementById("name").value="";

document.getElementById("brand").value="";

document.getElementById("ram").value="";

document.getElementById("storage").value="";

document.getElementById("price").value="";

document.getElementById("image").value="";


}



// SAVE DATA


function saveData(){

localStorage.setItem(

"farhanMobiles",

JSON.stringify(mobiles)

);

}



// SEARCH

document.getElementById("search").addEventListener(
"keyup",
showMobiles
);


// START

showMobiles();