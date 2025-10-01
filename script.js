const cards = document.getElementById('cards');

const cardsCount = 8;

cards.style.gridTemplateColumns = 'repeat(' + cardsCount + ', auto)';
cards.style.gridTemplateRows = 'repeat(' + cardsCount + ', auto)';
cards.style.width = (50 * cardsCount + (cardsCount - 1) * 15) + 'px';

let cardsArray = [];  //общий пустой массив ддя дивов (верстки)
let cellArray = [];  //общий пустой массив ддя экземпляров класса карточек (логики)

// let piratePosition = new Position(0, 1);  //экземпляр класса с координатами пирата
let shipPosition = new Position(0, 1);
let shipCoinsNumber = 0;

//отрисовать верстку ячеек
for (let i = 0; i < cardsCount; i++) {  //начинать с 0, потому что индексы в массиве начинаются с 0
    let stringArray = new Array(cardsCount);  //массив для одной строки (сначала пустой), количество элементов = длине поля (для верстки)
    let cellStringArray = new Array(cardsCount);  //массив для экземпляров классов карточек (для логики, не верстки), это будет один элемент родительского массива логических карточек

    for (let j = 0; j < cardsCount; j++) {
        let card = document.createElement('div');
        card.classList.add('card');
        card.classList.add('depot');  //всем карточкам присваиваются стили депо (предметы на них скрыты)
        stringArray[j] = card;    //массив строки заполнится дивами карточек
        cellStringArray[j] = new Card();  //в элемент массива ("строку") с логикой карточек добавится новый экземпляр класса Card, у него будет индекс как у соответствующего дива
    }
    cardsArray.push(stringArray);  //массив строки в цикле запушится в общий массив карточек
    cellArray.push(cellStringArray);  //массив "строки" экземпляров класса запушится в массив экземплярных карточек
}

//верстка всего поля
for (let i = 0; i < cardsCount; i++) {
    for (let j = 0; j < cardsCount; j++) {
        cards.appendChild(cardsArray[i][j]); //в html-элемент поля попадут все элементы большого массива, каждый из которых является дивом (клеткой), цикл пройдется по всему двумерному массиву
    }
}

//расположение спецкарточек (логических) (перезаписать значение карточек в массиве)
cellArray[2][1] = new CrocodileCard();
cellArray[2][2] = new PuddleCard();
cellArray[3][3] = new ArrowDownCard();

cellArray[1][1] = new Trap3Card();

cellArray[1][2] = new PuddleCard();

cellArray[1][4] = new CrocodileCard();
cellArray[4][1] = new HorizontalDoubleArrowCard();

cellArray[4][4] = new Arrow4sCard();
cellArray[5][2] = new VerticalDoubleArrowCard();

cellArray[5][3] = new TrapCard();

cellArray[4][3].depot.push(new Item);

//логика и стили карточек воды
for (let i = 0; i < cardsCount; i++) {
    cellArray[0][i] = new Water();
    cardsArray[0][i].classList.add(cellArray[0][i].prop);
    cardsArray[0][i].classList.add('animation-card');

    cellArray[cardsCount - 1][i] = new Water();
    cardsArray[cardsCount - 1][i].classList.add(cellArray[0][i].prop);
    cardsArray[cardsCount - 1][i].classList.add('animation-card');

    cellArray[i][0] = new Water();
    cardsArray[i][0].classList.add(cellArray[0][i].prop);
    cardsArray[i][0].classList.add('animation-card');

    cellArray[i][cardsCount - 1] = new Water();
    cardsArray[i][cardsCount - 1].classList.add(cellArray[0][i].prop);
    cardsArray[i][cardsCount - 1].classList.add('animation-card');
}

//изначальное расположение корабля (логика и стили)
cellArray[shipPosition.x][shipPosition.y] = new Ship();
cardsArray[shipPosition.x][shipPosition.y].classList.add('ship');
cardsArray[shipPosition.x][shipPosition.y].classList.add('animation-card');  //сразу, чтобы перевернулся при загрузке страницы, а потом уже не переворачивался при клике
cardsArray[shipPosition.x][shipPosition.y].setAttribute('coins-num', shipCoinsNumber.toString());  //положить переменную монет на корабле в псевдоэлемент корабля для отображения в самом начале

//перемещение пирата (каждому диву клетки задается функция переворачивания по клику)
for (let i = 0; i < cardsCount; i++) {
    for (let j = 0; j < cardsCount; j++) {
        cardsArray[i][j].onclick = () => {
            movePirate(i, j);
        };
    }
}

function movePirate(i, j) {  //присваивается каждой карточке по клику (i и j - координаты кликнутой клетки)
    let possibleCells = filterPossibleCells();  //условие, чтобы ходить только по разрешенным клеткам
    let isCellPossible = possibleCells.find((item) => item.x === new Position(i, j).x && item.y === new Position(i, j).y);  //если кликнутая находится среди разрешенных
    let thisCellClick = activePirate.position.x === new Position(i, j).x && activePirate.position.y === new Position(i, j).y;  //если клик по текущей клетке

    if (isCellPossible) {
        cellArray[activePirate.position.x][activePirate.position.y].possibleMove(new Position(activePirate.position.x, activePirate.position.y)).forEach(item => cardsArray[item.x][item.y].classList.remove('twinkle-card'));  //у класса клетки, на которой сейчас (все еще) стоит пират, вызывается метод определения возможных клеток, и они гаснут

        let nowPiratePosition = activePirate.position; //фиксируются изначальные координаты пирата для использования далее в первой итерации цикла
        //чтобы начался цикл, нужна nowPiratePosition, это позволит его запустить (вызвать метод) и в дальнейшем перезаписывать в нем переменные

        let nextPiratePosition = new Position(i, j);  //зафиксировать координаты кликнутой клетки (позиция пирата, которую надо обработать в текущий момент)

        let latency = 0;  //переменная, чтобы при необходимости переворота нескольких карточек они перевернулись по очереди

        while (nextPiratePosition !== nowPiratePosition) {  //пока не попадется клетка, на которой можно стоять (nextPiratePosition в этом случае не перезапишется, потому что метод вернет newPose, и останется равным nowPiratePosition)

            latency++;  //каждая итерация увеличит задержку переворота каждой последующей карточки

            setTimeout((next, now) => {
                cardsArray[next.x][next.y].classList.add('animation-card'); //#
                cardsArray[next.x][next.y].classList.add(cellArray[next.x][next.y].prop);  //#присваиваются стили по свойству класса этой карточки
                cardsArray[now.x][now.y].classList.remove('pirate-card');  //#у предыдущей стили изображения пирата убираются

                // убрать предмет с прошлой карточки (убрать из depot, стереть его стили) (цикл запустится, если багаж не пустой)
                for (let i = 0; i < activePirate.baggage.length; i++) {  //проверить весь багаж пирата

                    let currentBaggageItem = activePirate.baggage[i];  //текущий предмет из багажа

                    cellArray[now.x][now.y].removeFromDepot(currentBaggageItem);  //удалить предмет из старой логической карточки (вызвать метод удаления, depot от этого само изменится)
                    cardsArray[now.x][now.y].removeChild(currentBaggageItem.miniItem); //#удалить див из родителя

                    let addedItem = cellArray[next.x][next.y].addToDepot(currentBaggageItem);  // перенести предмет в депо другой карточки (добавить там в depot, добавить там ее стили), а результат вызова метода записать в переменную (true/false - добавился или нет)
                    cardsArray[shipPosition.x][shipPosition.y].setAttribute('coins-num', shipCoinsNumber.toString()); //обновить число монет у корабля, если оно изменилось

                    if (addedItem) {  //если предмет добавился
                        cardsArray[next.x][next.y].appendChild(currentBaggageItem.miniItem);  //#добавить див предмета новому родителю
                    } else {  //иначе убрать его из багажа пирата (предмет пропал с концами)
                        activePirate.baggage = activePirate.baggage.filter(item => item !== activePirate.baggage[i]);
                        i--;  //откатить i, чтобы цикл не закончился раньше времени из-за укорочения массива (массив укоротится, но цикл продолжится правильно - по еще не пройденным элементам)
                    }

                    // alert(shipCoinsNumber); //изменить счетчик монет (в случае, если это корабль, его addToDepot не запишет монету в depot корабля, но изменит счетчик)
                }

                cardsArray[next.x][next.y].classList.add('pirate-card');  //#изображение пирата переместится на новую карточку
                cardsArray[next.x][next.y].classList.remove('depot');  //#открываются предметы на карточке (удаление класса depot уберет display:none у его детей)
            }, latency * 700, nextPiratePosition, nowPiratePosition);  //при изменении nextPiratePosition будет меняться next для актуализации замыкания

            activePirate.position = cellArray[nextPiratePosition.x][nextPiratePosition.y].arrive(nowPiratePosition, nextPiratePosition);  //клетка, в которую его посылают (на клетке nextPiratePosition м.б. нельзя стоять и она пошлет дальше), activePirate.position обновляется, теперь это результат вызова метода у кликнутой либо промежуточной клетки

            nowPiratePosition = nextPiratePosition;  //обновляется, теперь now - клетка, куда пират пришел (она была целью, была next)
            nextPiratePosition = activePirate.position;  //обновляется, теперь next - результат вызова метода у кликнутой/промежуточной клетки (может вернуть новую, а может эту же, и когда вернет эту же, цикл while закончится)
        }

        setTimeout(() => {
           filterPossibleCells().forEach(item => cardsArray[item.x][item.y].classList.add('twinkle-card'));
        }, latency * 700 + 400);  //у клетки с текущей позицией вызывается метод определения возможных клеток вокруг, и каждая подсвечивается
    } else if (thisCellClick) {
        // alert('Мы уже тут!');
    } else {  //если клик по далекой клетке
        // alert('Пират не может ходить так далеко!');
    }
}

//стили и логика движения корабля
function moveShip(oldPose, newPose) {
    setTimeout(() => {    //перемещение с той же задержкой, что и у пирата, чтобы они двигались вместе
        cardsArray[oldPose.x][oldPose.y].classList.remove('ship');  //убираются и добавляются стили у клеток с/без корабля
        cardsArray[newPose.x][newPose.y].classList.add('ship');

        cardsArray[oldPose.x][oldPose.y].removeAttribute('coins-num'); //убрать псевдоэлемент с числом монет у предыдущей карточки (там уже нет корабля)
        cardsArray[newPose.x][newPose.y].setAttribute('coins-num', shipCoinsNumber.toString()); //добавить новой карточке псевдоэлемент, чтобы число монет ездило вместе с кораблем
    }, 700);

    //в массиве логических карточек меняются местами классы (корабль/вода), индексы ячеек не меняются
    [cellArray[oldPose.x][oldPose.y], cellArray[newPose.x][newPose.y]] = [cellArray[newPose.x][newPose.y], cellArray[oldPose.x][oldPose.y]];
}

//узнать, на каких карточках есть предметы (по логике, в depot)
for (let i = 0; i < cardsCount; i++) {
    for (let j = 0; j < cardsCount; j++) {
        //отрисовать на карточке предметы по содержимому depot (depot - массив экземпляров Item, у каждого - свойство для стилей)
        cellArray[i][j].depot.forEach(item => {
            let miniItem = document.createElement('div');
            miniItem.classList.add(item.prop);
            cardsArray[i][j].appendChild(miniItem);

            item.miniItem = miniItem;  //элементу массива depot (экземпляру Item) переписать свойство miniItem, положив туда див (связать логику и верстку)

            //диву сделать обработчик по клику для выделения
            miniItem.addEventListener('click', () => takeItem(item))  //передавать в функцию логический элемент
            function takeItem(logicElem) {
                // if () {

                if (!logicElem.miniItemBorder && activePirate.canTakeItem(logicElem.prop)) {  //обращаться к его свойствам (в одном хранится состояние рамки, другое возвращает возможность взять предмет)
                    logicElem.miniItem.style.border = '2px solid red';  //по клику на предмет - красная рамка
                    logicElem.miniItemBorder = true;
                    activePirate.baggage.push(logicElem);

                    //убрать старые желтые рамочки клеток при выборе предмета
                    let prevPossibleCells = cellArray[activePirate.position.x][activePirate.position.y].possibleMove(new Position(activePirate.position.x, activePirate.position.y));
                    for (let i = 0; i < prevPossibleCells.length; i++) {
                        cardsArray[prevPossibleCells[i].x][prevPossibleCells[i].y].classList.remove('twinkle-card');
                    }
                } else {
                    logicElem.miniItem.style.border = 'none';
                    logicElem.miniItemBorder = false;
                    activePirate.baggage = activePirate.baggage.filter(item => item !== logicElem);  //выложить предмет из багажа пирата (в depot клетки он останется)
                }

                let withItemPossibleCells = filterPossibleCells();
                for (let i = 0; i < withItemPossibleCells.length; i++) {  //перерисовать желтые рамочки клеток при выборе предмета
                    cardsArray[withItemPossibleCells[i].x][withItemPossibleCells[i].y].classList.add('twinkle-card');
                }
            }
        })
    }
}


let piratesArray = [];  //массив для экземпляров класса пирата
let pirate1 = new Pirate();  //первый экземпляр
piratesArray.push(pirate1);
let activePirate = piratesArray[0];  //назначение активного пирата
cardsArray[activePirate.position.x][activePirate.position.y].classList.add('pirate-card');  //присваивание стилей карточке с его координатами

function filterPossibleCells() {
    let possibleCells = [];

    if (activePirate.baggage.length === 0) {
        possibleCells = cellArray[activePirate.position.x][activePirate.position.y].possibleMove(activePirate.position); //вызов метода у экземпляра класса по координатам (определяются клетки вокруг, на которые можно пойти)
    } else {
        let withoutBaggagePossibleCells = cellArray[activePirate.position.x][activePirate.position.y].possibleMove(activePirate.position);
        for (let i = 0; i < withoutBaggagePossibleCells.length; i++) {
            if (!cardsArray[withoutBaggagePossibleCells[i].x][withoutBaggagePossibleCells[i].y].classList.contains('depot') || cardsArray[withoutBaggagePossibleCells[i].x][withoutBaggagePossibleCells[i].y].classList.contains('ship')) {
                possibleCells.push(withoutBaggagePossibleCells[i]);
            }
        }

        possibleCells = possibleCells.filter(item => {
            return cellArray[item.x][item.y].endOfMove;
        });
    }

    return possibleCells;
}