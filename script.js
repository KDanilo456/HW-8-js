const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

const string = 'Mango';

for (let i = 0; i < friends.length; i++) {
    if (friends.includes(string)) {
        console.log(friends.join(", "));
        break;    
    }
}

console.log(friends.join(", "));

const cards = [
    'Карточка-1',
    'Карточка-2',
    'Карточка-3',
    'Карточка-4',
    'Карточка-5',
]

const cardToRemove = cards.splice(2,1);

console.log(cards);

const cardToInsert = cards.splice(5,0, 'Карточка-6');

console.log(cards);

const cardToUpdate = cards.splice(2, 1, 'Карточка-3', 'Карточка-4');;

console.log(cards);