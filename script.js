const newNote = document.getElementById('add-note-button');

newNote.addEventListener('click', function (event){
    console.log('Произошло событие', event.type)
    let popUp = document.querySelector('.popup-section');
    popUp.classList.remove('hidden');
})

const closeNote = document.getElementById('pop-up');

closeNote.addEventListener('click', function (event){
    let Closer = document.querySelector('.popup-section');
    Closer.classList.add('hidden');
})