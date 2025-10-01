class Position {  //нужен, чтобы два его свойства - x и y - использовались как переменные координат (для удобства!)
    x = 0;
    y = 0;

    constructor(x, y) {  //принимает две координаты и делает их своими свойствами
        this.x = x;
        this.y = y;
    };
}

//в классе обычной карточки метод arrive возвращает переданную новую позицию (это ее же координаты, она становится окончательной точкой, больше никуда не посылает)
class Card {
    prop = 'normal';
    endOfMove = true;

    arrive(oldPose, newPose) {
        return newPose;
    };

    //метод определения клеток, куда можно отсюда уйти (подсвечиваются), у обычной карточки возвращает 8 клеток вокруг
    possibleMove(oldPose, pirate) {  //oldPose, т.к. нужно проверить, куда можно идти со старой (текущей) позиции, а не с новой (кликнутой)
        return [new Position(oldPose.x - 1, oldPose.y),
            new Position(oldPose.x + 1, oldPose.y),
            new Position(oldPose.x, oldPose.y - 1),
            new Position(oldPose.x, oldPose.y + 1),
            new Position(oldPose.x - 1, oldPose.y - 1),
            new Position(oldPose.x + 1, oldPose.y + 1),
            new Position(oldPose.x - 1, oldPose.y + 1),
            new Position(oldPose.x + 1, oldPose.y - 1)];
    }

    depot = [];  //массив для предметов на карточке
    addToDepot(newItem) {
        this.depot.push(newItem);
        return true;
    };

    removeFromDepot(carriedItem) {
        this.depot = this.depot.filter(item => item !== carriedItem);
    };

}

class Item {
    prop = 'mini-coin';
    miniItem = undefined;  //сюда положится див с изображением предмета
    miniItemBorder = false;
}

class Cart {
    prop = 'mini-cart';
    miniItem = undefined;  //сюда положится див с изображением предмета
    miniItemBorder = false;
}

class Pirate {
    prop = 'pirate-card';
    position = new Position(0, 1);
    baggage = [];
    canTakeItem(item) {
        let isCart = false;
        for (let i = 0; i < this.baggage.length; i++) {
            if (this.baggage[i].prop === 'mini-cart') {
                isCart = true;
            }
        }
        if (this.baggage.length === 0) {
            return true;
        } else if (isCart && this.baggage.length <= 2) {
            return true;
        } else if (this.baggage.length <= 1 && item === 'mini-cart') {
            return true;
        }
    }
}

//родительский класс для стрелок
class ArrowCard extends Card {
    endOfMove = false;
    directions = [  //список разниц координат текущей клетки с координатами клеток всех возможных 8 направлений
        {x: -1, y: -1},
        {x: -1, y: 0},
        {x: -1, y: 1},
        {x: 0, y: -1},
        {x: 0, y: 1},
        {x: 1, y: -1},
        {x: 1, y: 0},
        {x: 1, y: 1},
    ];

    possibleMove(oldPose) {
        let parentResult = super.possibleMove(oldPose);  //результат вызова родительского метода (8 окружающих клеток)
        return parentResult.filter(item => this.directions.some(item1 => item1.x === (item.x - oldPose.x) && item1.y === (item.y - oldPose.y)));
        //в массиве directions каждый элемент проверяется на совпадение с разницей каждого элемента родительского массива и текущей клетки (центральной) (отдельно свойства x и y), в случае совпадения элементы родительского массива складываются в массив с результатами
    };
}

//в классе карточки с крокодилом метод arrive возвращает переданную старую позицию (новую принять нельзя)
class CrocodileCard extends Card {
    prop = 'crocodile';
    endOfMove = false;

    arrive(oldPose, newPose) {
        this.message();
        return oldPose;
    };

    message() {
        alert('Крокодил!')
    };
}

//в классе карточки с лужей метод arrive возвращает новый экземпляр класса позиции (X и Y вычисляются)
class PuddleCard extends Card {
    prop = 'puddle';
    endOfMove = false;

    arrive(oldPose, newPose) {
        return new Position((newPose.x + (newPose.x - oldPose.x)), (newPose.y + (newPose.y - oldPose.y)))
    };
}

//в классе карточки со стрелкой вниз метод arrive возвращает новый экземпляр класса позиции (X вычисляется, Y тот же)
class ArrowDownCard extends Card {
    prop = 'arrow-down';
    endOfMove = false;
    arrive(oldPose, newPose) {
        return new Position((newPose.x + 1), newPose.y)
    };
}

//в классе карточки с монетой метод как в родительском (возвращает новую позицию)
class CoinCard extends Card {
    prop = 'coin';
}

class TrapCard extends Card {
    prop = 'trap';
    trapTime = 0;

    possibleMove(oldPose) {
        if (this.trapTime === 1) { //при первом попадании arrive вызовется раньше, и сразу сделает trapTime = 1
            return [new Position(oldPose.x, oldPose.y)]; //при этих условиях первое попадание вернет среди возможных только эту же клетку
        }
        else {
            this.trapTime = 0;  //чтобы повторное попадание в ловушку снова запускало ее прохождение
            return super.possibleMove(oldPose);  //вернет 8 окружающих клеток
        }
    };

    arrive(oldPose, newPose) {  //вызовется для кликнутой клетки до possibleMove для нее же, поэтому сразу изменит trapTime
        this.trapTime++;
        return newPose;
    };

}

class Trap3Card extends TrapCard {
    prop = 'trap3';
    trapTime = 0;
    //possibleMove и arrive сюда вписывать нельзя
}

//в классе карточки с пушкой метод arrive возвращает координаты крайней клетки по направлению противоположному тому, откуда к ней пришли
class GunLeftCard extends Card {
    prop = 'gun-left';

    arrive(oldPose, newPose) {
        return new Position(newPose.x, 0);  //выстрелит в воду влево
    };
}

class HorizontalDoubleArrowCard extends ArrowCard {
    prop = 'horizontal-double-arrow';
    directions = [   //вызовется родительский метод possibleMove (результат - массив с клетками вокруг кликнутой), а directions для фильтрации этого массива используются отсюда, подсветятся соседние клетки по горизонтали
        {x: 0, y: -1},
        {x: 0, y: 1},
    ];
}

class VerticalDoubleArrowCard extends ArrowCard {
    prop = 'vertical-double-arrow';
    directions = [   //вызовется родительский метод possibleMove (результат - массив с клетками вокруг кликнутой), а directions для фильтрации этого массива используются отсюда, подсветятся соседние клетки по горизонтали
        {x: -1, y: 0},
        {x: 1, y: 0},
    ];
}

class Arrow4sCard extends ArrowCard {
    prop = 'arrow-4s';
    directions = [   //вызовется родительский метод possibleMove (результат - массив с клетками вокруг кликнутой), а directions для фильтрации этого массива используются отсюда, подсветятся соседние клетки по горизонтали и вертикали
        {x: 0, y: -1},
        {x: 0, y: 1},
        {x: -1, y: 0},
        {x: 1, y: 0},
    ];
}

class Water extends Card {
    prop = 'water';

    arrive(oldPose, newPose) {
        if (cellArray[oldPose.x][oldPose.y].prop === 'ship') {  //если это не только вода, но и по координатам этой клетки располагается корабль
            // this.message();
            moveShip(oldPose, newPose);  //вызовется функция движения корабля с такими же аргументами координат
        }
        return super.arrive(oldPose, newPose);  //вернет то же, что и родительский (но здесь у метода еще другая задача - корабль - поэтому прописывается так)
    };

    possibleMove(oldPose) {  //вызовется родительский метод (результат - массив с клетками вокруг кликнутой), он отфильтруется по параметрам клеток воды, результатом будут только клетки воды, + ограничение min и max, чтобы не было ошибок
        return super.possibleMove(oldPose).filter(item => ((item.x === 0) || (item.x === cardsCount - 1) || (item.y === 0) || (item.y === cardsCount - 1)) && (item.x >= 0 && item.x < cardsCount && item.y >= 0 && item.y < cardsCount))
    };

    addToDepot(newItem) {
        return false;
    }
}

class Ship extends Water {
    prop = 'ship';
    endOfMove = true;

    possibleMove(oldPose) {    //oldPose - свои координаты для корабля
        let result = super.possibleMove(oldPose);  //сначала будет результат как у родителя (в нем - только клетки воды)

        if (oldPose.x === 0) {  //+ в зависимости от берега
            result.push(new Position(oldPose.x + 1, oldPose.y));  //к родительскому массиву добавить еще элемент клетки нужного берега
            return result.filter(item => item.y >= 1 && item.y < cardsCount - 1); //+ отфильтровать крайние клетки, чтобы корабль не заплывал за угол
        } else if (oldPose.x === cardsCount - 1) {
            result.push(new Position(oldPose.x - 1, oldPose.y));
            return result.filter(item => item.y >= 1 && item.y < cardsCount - 1);
        } else if (oldPose.y === 0) {
            result.push(new Position(oldPose.x, oldPose.y + 1));
            return result.filter(item => item.x >= 1 && item.x < cardsCount - 1);
        } else if (oldPose.y === cardsCount - 1) {
            result.push(new Position(oldPose.x, oldPose.y - 1));
            return result.filter(item => item.x >= 1 && item.x < cardsCount - 1);
        }
    };

    addToDepot(newItem) {
        if (newItem.prop !== 'mini-coin') {       //если предмет - монета, он не добавится в депо карточки корабля (как в родительском методе), другие - добавятся
            this.depot.push(newItem);
            return true;
        }
        shipCoinsNumber++;  //а иначе просто изменится счетчик монет
        return false;
    }
}




