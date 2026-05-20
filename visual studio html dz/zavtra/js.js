let mas=[];
for(let i = 0;i<10;i++){
    mas[i]=prompt(`число ${i+1}`);
}
let right=[];
for(let i = 0;i<10;i++){
    if(mas[i] ==0 || mas[i] % 2){
        right[right.length]=mas[i];
    }
}
alert(right);