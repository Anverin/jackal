// const waters = document.getElementById('waters');
//
// const watersCount = 6;
//
//
//
// for (let i = 0; i < watersCount + 3; i++) {
//         let water = document.createElement('div');
//         water.classList.add('water');
//     waters.appendChild(water);
//
// }


// let crocodileXCoordinates = 1;
// let crocodileYCoordinates = 1;
//
// let puddleXCoordinates = 1;
// let puddleYCoordinates = 2;
//
// let arrowDownXCoordinates = 2;
// let arrowDownYCoordinates = 2;

// cardsArray[crocodileXCoordinates][crocodileYCoordinates].addEventListener('click', function () {
//     this.classList.add('crocodile');
//     setTimeout(() => {
//         this.classList.remove('active');
//     }, 350)
// });

// cardsArray[puddleXCoordinates][puddleYCoordinates].addEventListener('click', function () {
//     this.classList.add('puddle');
//     setTimeout(() => {
//         this.classList.remove('active');
//     }, 350)
// });
//
// cardsArray[arrowDownXCoordinates][arrowDownYCoordinates].addEventListener('click', function () {
//     this.classList.add('arrow-down');
// });



// if(this.classList) {  //this - элемент, по которому был клик
//     for (let k = 0; k < cardsArray.length; k++) {
//         for (let l = 0; l < cardsArray.length; l++)
//             cardsArray[k][l].classList.remove('pirate-card');
//     }
//     this.classList.add('pirate-card');
// }

//для одномерного массива карточек
// for (let i = 1; i <= cardsCount*cardsCount; i++) {
//     let card = document.createElement('div');
//     card.classList.add('card');
//     cards.appendChild(card);
//     cardsArray.push(card);
//     card.addEventListener('click', function () {
//             turnCard(card);
//         });
// }
// cardsArray[6].classList.add('pirate-card');
// function turnCard(card) {
//     // if (card.classList.contains('active')) {
//     //     card.classList.add('animation-card');
//     //     setTimeout(() => {
//     //         card.classList.remove('active');
//     //     }, 300);
//     // }
//     //
//     // else {
//     //     card.classList.add('animation-card');
//     setTimeout(() => {
//         // card.classList.add('active');
//     }, 300);
//     // card.classList.add('pirate-card');
//     // }
//
//     // card.addEventListener("animationend", AnimationHandler, false);
//
//     // function AnimationHandler () {
//     //     card.classList.remove('animation-card');    // удалить класс с анимацией, чтобы можно было снова его повесить
//     // }
// }

// let pirateXCoordinates = 2;
// let pirateYCoordinates = 2;


// for (let i = 0; i < cardsCount; i++) {
// if (cardsArray[i].classList.contains('pirate-card')) {
//     pirateCoordinates = i;
// }
// }

// //перемещение пирата в двумерном массиве
// for(let i = 0; i < cardsArray.length; i++) {
//     cardsArray[i].onclick = function(){
//         if(this.classList) {
//             for (let j = 0; j < cardsArray.length; j++) {
//                 cardsArray[j].classList.remove('pirate-card');
//             }
//             this.classList.add('pirate-card');
//         }
//     }
// }

//из possibleMove общего класса стрелок

// let result = [];
//
// for (let i = 0; i < parentResult.length; i++) {
//      // if (parentResult[i].x === oldPose.x && ((parentResult[i].y === oldPose.y - 1) || (parentResult[i].y === oldPose.y + 1))) {
//      //     result.push(parentResult[i]);
//     let x = parentResult[i].x - oldPose.x;
//     let y = parentResult[i].y - oldPose.y;
//
//     console.log(x, y);
//
//     if (this.directions.some(item => item.x === x && item.y === y)) {  //если в массиве разниц есть совпадающая с вычисленной в этой итерации цикла for, клетку из родительского массива, для которой производилось вычисление, положить в result
//         result.push(parentResult[i]);
//     }

// {
//
// }

// for (let j = 0; j < this.directions.length; j++) {
//     if (this.directions[j].x === x && this.directions[j].y === y) {
//
//     }
// }
// }

// console.log(result);
// return result;

// let fibonacci = function (n) {
//     let prev = 0;
//     let next = 1;
//
//     // for (let i = 0; prev <= n; i++) {
//     while (prev <= n) {
//         // let num = next;
//         // next = prev + next;
//         // prev = num;
//
//
//         let num = prev + next;
//         prev = next;
//         next = num;
//
//     }
//
//     console.log(prev, next);
//     // }
//
//     return prev;
// };



//это вообще не надо, чтобы не переворачивались далекие карты
// for (let i = 0; i < cardsCount; i++) {
//     for (let j = 0; j < cardsCount; j++) {
//         cardsArray[i][j].addEventListener('click', function () {
//             this.classList.add('animation-card');  //вызывается анимация переворота у кликнутой клетки (в любом случае)
//         })
//
//         //в зависимости от свойства в классе, экземпляр которого находится по таким же индексам, что и див клетки, диву по клику присваиваются стили
//             cardsArray[i][j].addEventListener('click', function () {
//                 setTimeout(() => {
//                     this.classList.add(cellArray[i][j].prop);
//                 }, 400);
//             })
//     }
// }

// if (Math.abs(piratePosition.x - i) <= 1 && Math.abs(piratePosition.y - j) <= 1) {  //ограничить перемещение одной клеткой в любую сторону


// if (i === crocodileXCoordinates && j === crocodileYCoordinates) {
//     alert('Ой!');
// } else {
//     piratePosition.x = i;
//     piratePosition.y = j;
// }

// piratePosition = cellArray[i][j].arrive(piratePosition, new Position(i, j));  //если новая позиция возможна, у карты (логической) вызывается метод, в который передаются старая позиция (хранится в переменной) и новая (создается экземпляр класса позиции с координатами, взятыми из цикла), по итогу обновляется переменная с координатами пирата

// if (!(piratePosition.x === i && piratePosition.y === j)) {  //если пират пришел на необычную клетку (ее метод возвращает не то, что было передано), нужно идти дальше
//в этом месте i и j - координаты кликнутой клетки, а piratePosition - где фактически стоит пират после клика на нее, они не совпадают
//НАДО ПОНЯТЬ, КАК ИДТИ ДАЛЬШЕ

// }
//в cellArray по координатам хранится экземпляр класса Card (один из), у него вызывается метод arrive, куда передаются 2 аргумента: экземпляр класса Position уже созданный (откуда пират идет) и создаваемый (новый экземпляр с новыми координатами)
//результат вызова этого метода присваивается в piratePosition, чтобы пират перемещался (возвращаются новые координаты местонахождения пирата), переменная piratePosition обновляется и в дальнейшем будет использована как oldPose

//надо вызвать метод у клетки, на которой теперь фактически стоит пират
// piratePosition = cellArray[currentPiratePosition.x][currentPiratePosition.y].arrive(cellPosition, currentPiratePosition);
//передать предыдущую позицию + текущую


//НЕ СРАБОТАЛО (НЕЛЬЗЯ ПРОСТО МАХНУТЬСЯ СПИСКОМ КЛАССОВ)
// [cardsArray[oldPose.x][oldPose.y], cardsArray[newPose.x][newPose.y]] = [cardsArray[newPose.x][newPose.y], cardsArray[oldPose.x][oldPose.y]];

//  let newClassList = cardsArray[newPose.x][newPose.y].classList;
// cardsArray[newPose.x][newPose.y].classList = cardsArray[oldPose.x][oldPose.y].classList;
//  cardsArray[oldPose.x][oldPose.y].classList = newClassList;

// class Card {
//     prop = 'normal';
//
//     arrive(oldPose, newPose) {
//         return newPose;
//     }
//
//     //метод определения клеток, куда можно отсюда уйти (подсвечиваются), у обычной карточки возвращает 8 клеток вокруг
//     possibleMove(oldPose) {  //oldPose, т.к. нужно проверить, куда можно идти со старой (текущей) позиции, а не с новой (кликнутой)
//         return [new Position(oldPose.x - 1, oldPose.y),
//             new Position(oldPose.x + 1, oldPose.y),
//             new Position(oldPose.x, oldPose.y - 1),
//             new Position(oldPose.x, oldPose.y + 1),
//             new Position(oldPose.x - 1, oldPose.y - 1),
//             new Position(oldPose.x + 1, oldPose.y + 1),
//             new Position(oldPose.x - 1, oldPose.y + 1),
//             new Position(oldPose.x + 1, oldPose.y - 1)];
//     }
// }

// class CrocodileCard extends Card {
//     prop = 'crocodile';
//
//     arrive(oldPose, newPose) {
//         this.message();
//         return oldPose;
//     }
//
//     message() {
//         alert('Крокодил!')
//     }
// }