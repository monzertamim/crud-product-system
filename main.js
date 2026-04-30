let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discound = document.getElementById('discound');
let cateogry = document.getElementById('cateogry');
let count = document.getElementById('count');
let sumit = document.getElementById('sumit');
let total = document.getElementById('total');
let tem ;
let mood = 'Cerate';





//get total 

function getTotal(){
    if (price.value != ''){
        let reuslt = (+price.value + +taxes.value + +ads.value) - (+discound.value);
        total.innerHTML = reuslt;
        total.style.background = 'rgba(23, 253, 2, 0.86)';
    }else{
        total.innerHTML = '';
        total.style.background ='red';
    }
}

// cerate proudect 

let datapro = [];

if(localStorage.Proudect != null){
    datapro = JSON.parse(localStorage.Proudect);
}else{
    datapro = [];
}

sumit.onclick = function() {
    let  newpro  ={
        title : title.value.toLowerCase(),
        price : price.value,  
        taxes : taxes.value,
        ads : ads.value,
        discound : discound.value,
        total :total.innerHTML,
        count : count.value,
        cateogry : cateogry.value.toLowerCase(),

}
if(newpro.title && newpro.price && newpro.cateogry  != ''){
if(mood == 'Cerate'){
    if(newpro.count > 1 ){
        for(let i=0 ; i < newpro.count ; i++){
            datapro.push(newpro);
        }
    }else{
    datapro.push(newpro);}
}else{
    datapro[tem] = newpro;
    count.style.display = 'block';
    sumit.innerHTML = 'Cerate';
    mood = 'Cerate';
}
//SAVE DATA

    localStorage.setItem('Proudect',JSON.stringify(datapro))
    cleardata();
    getTotal();
    ShowData();
    
}
}


//clear input 


function cleardata(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discound.value = '';
    total.innerHTML = '';
    count.value = '';
    cateogry.value = '';
     total.style.background ='red';
}

// red 

function ShowData(){
    let table = '';
    for (let i = 0 ; i < datapro.length ; i++){
        table +=`
         <tr>
                <td>${i + 1}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discound}</td>
                <td>${datapro[i].cateogry}</td>
                <td>${datapro[i].total}</td>
                <td ><button id="update"  onclick= "updateData(${i})">UPDATE</button></td>
                <td ><button id="delete"  onclick=" deleteData (${i})">DLEATE</button></td>                                                                                                                                   
                
         </tr> 
        `
    }
    
    document.getElementById('tbody').innerHTML = table; 
    let deleteall = document.getElementById('deleteall');

    if(datapro.length > 0 ){
        deleteall.innerHTML = `<button>Dlete All (${datapro.length}) </button>`

    }else{
       deleteall.innerHTML = ''; 
    }
    
}
ShowData();



// DELETE ITEMS 


function deleteData(i){
    datapro.splice(i,1);
    localStorage.Proudect =  JSON.stringify(datapro);
    ShowData();
   
}



//   delete all  


function deleteall(){
    localStorage.removeItem('Proudect');
    datapro.splice(0);
    ShowData();
}


//update data

function updateData(i){
    title.value = datapro[i].title;
    taxes.value = datapro[i].taxes;
    price.value = datapro[i].price;
    ads.value = datapro[i].ads;
    discound.value = datapro[i].discound;
    cateogry.value = datapro[i].cateogry;
    getTotal();
    count.style.display = 'none';
    tem = i;
    mood = 'Update';
    sumit.innerHTML = 'Update';
    scroll({
        top : 0 ,
        behavior : 'smooth'
    })
}

// Serach 

let SerachMood = 'title';

let Serach = document.getElementById('serach')

function getSearchMood(id){
    if(id == 'searchtital'){
       SerachMood = 'title';
       Serach.placeholder  = 'Serach By title';
    }else{
       SerachMood = 'Cateogry';
       Serach.placeholder  = 'Serach By Cateogry'; 
    }

    Serach.focus();
    Serach.value = '';
    ShowData();
}


function SerachData(value){
    let table = '';
    if(SerachMood == 'title'){
        for(let i =0 ;i < datapro.length ; i ++){
           if(datapro[i].title.toLowerCase().includes(value)){
              table +=`
              <tr>
                <td>${i + 1}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discound}</td>
                <td>${datapro[i].cateogry}</td>
                <td>${datapro[i].total}</td>
                <td ><button id="update"  onclick= "updateData(${i})">UPDATE</button></td>
                <td ><button id="delete"  onclick=" deleteData (${i})">DLEATE</button></td>                                                                                                                                   
                
             </tr> 
               `
            }
            
          }
         }else{
             for(let i =0 ;i < datapro.length ; i ++){
                if(datapro[i].cateogry.toLowerCase().includes(value)){
                table +=`
                <tr>
                <td>${i }</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discound}</td>
                <td>${datapro[i].cateogry}</td>
                <td>${datapro[i].total}</td>
                <td ><button id="update"  onclick= "updateData(${i})">UPDATE</button></td>
                <td ><button id="delete"  onclick=" deleteData (${i})">DLEATE</button></td>                                                                                                                                   
                
             </tr> 
               `

                  }
                } 
             
        }
    
document.getElementById('tbody').innerHTML = table;
    
}