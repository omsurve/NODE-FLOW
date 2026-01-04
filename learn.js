// let datas = [
//     {name:"om",profession:"developer"},
//     {name:"tom",profession:"designer"}
// ];

// function getdata(){
//     setTimeout(()=>{
//         let output = "";

//         datas.forEach((data,index)=>{
//             output += `<li>${data.name}</li>`;
//         })
//         document.body.innerHTML = output;
//     },1000)
// }

// function createdata(newdata){
//     return new Promise(((resolve,reject)=>{
//         setTimeout(() => {
//             datas.push(newdata);
//             let err= false;
//             if(!err){
//                 resolve();
//             }else{
//                 reject("Kuch to gadbad hai !");
//             }
            
//         getdata}, 2000);
//  }))
// }

// createdata({name:"dom",profession:"manager"}).then(getdata).catch((err)=>console.log(err));

// Async Await
// async function start(){
//     await createdata({name:"dom",profession:"manager"});
//     getdata();
// }
// start();

// Practice 

function task1(){
    return new Promise((resolve)=>{
        setTimeout(() => {
        console.log("Task 1 completed");
        resolve();
    }, 1000);
    })
}
function task2(){
    return new Promise((resolve)=>{
        setTimeout(() => {
        console.log("Task 2 completed");
        resolve();
    }, 3000);
    })
}
function task3(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
        let error = true;
        if(!error){
            console.log("Task 3 completed");
            resolve();
        }else{
            console.log("Task 3 failed");
            reject();
        }
    }, 2000);
    })
}
function task4(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("Task 4 completed");
            resolve();
        }, 1500);
    })
}
function task5(){
    return new Promise((resolve)=>{
        setTimeout(() => { 
            console.log("All Tasks completed");
            resolve();
        }, 1900);
    })
}
async function start(){
    try{
        await task1();
        await task2();
        await task3();
        await task4();
        await task5();
    }catch{
        console.log("Something went Wrong !!");
    }
}
start();