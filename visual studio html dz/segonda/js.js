let result = prompt("общая сумма продаж за месяц");
alert(`зарплата сотрудника состовляет:${result*0.1 + 250}`);
alert(`зарплата сотрудника состовляет:${result*0.1 + 250}$`);

let proverka=0;
let hour = prompt("часы");
let minutes = prompt("минуты");
let seconds = prompt("секунды");
if(hour<24 && hour>-1){
    proverka++;
}
if(minutes<60 && minutes>-1){
    proverka++;
}
if(seconds<60 && minutes>-1){
    proverka++;
}
if(proverka==3){
    alert('всё правильно');
}
else{
    alert('время неправильно');
}

let age = prompt("Сколько вам лет");

if(age>-1 && age<12){
    alert('ты ребёнок')
}
if(age>11 && age<19){
    alert('ты подросток')
}
if(age>18 && age<60){
    alert('ты взрослый')
}
if(age>59){
    alert('ты слишко стар чтобы играть в майнкрафт')
}

let money = prompt("сумма (для скидок)");

if(money>199 && money<300){
    alert(`сумма ${money- money*0.03}`)
}
if(money>299 && money<500){
    alert(`сумма ${money- money*0.05}`)
}
if(money>499){
    alert(`сумма ${money- money*0.07}`)
}

let usd = prompt("какая сумма");

let value = prompt("какой тип валюты 1 EUR 2 UAH 3 AZN");

if(value==1){
    alert(`получится ${usd*0.92}`)
}
if(value==2){
    alert(`получится ${usd*36.94}`)
}
if(value==3){
    alert(`получится ${usd*1.7}`)
}

let raz=0;
let num = 1000

do{
    num=num/2;
    raz++;
}while (num>50)

alert(`число ${num} раз ${raz}`);

raz=0;
let i;
for (i = 1000; i >50; raz++) {
    i=i/2;
    
}

alert(`число ${i} раз ${raz}`);