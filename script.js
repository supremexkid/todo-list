
const AllNotes = [
    { id: 1, text: "Первый элемент" },
    { id: 2, text: "Второй элемент" },
    { id: 3, text: "Третий элемент" }
];
let nextId = 4; // счётчик для уникальных ID

// Удаление Note из списка

const DeleteNote = function(noteId){
    const id = Number(noteId);
    for(let i = 0; i < AllNotes.length; i++){
        if (AllNotes[i].id === id){
            AllNotes.splice(i, 1);
            const listItem = document.querySelector(`li[data-note-id="${noteId}"]`);
            if (listItem) {
                listItem.remove();
            }
            
            break;
        }
    }
}

const newNote = document.getElementById('add-note-button');

newNote.addEventListener('click', function (event){
    console.log('Произошло событие', event.type)
    let popUp = document.querySelector('.popup-section');
    popUp.classList.remove('hidden');
})

// закрытие Note по клику на затемненный фон
const closeNote = document.getElementById('pop-up');

closeNote.addEventListener('click', function (event){
    let Closer = document.querySelector('.popup-section');
    if (event.target === event.currentTarget){
        Closer.classList.add('hidden');
    }
})


// сохраннение Note в список

const saveNote = document.getElementById('apply-popup');
saveNote.addEventListener('click', function (event){
    event.preventDefault();
    const inputValue = document.getElementById('search-input-form'); // извлекаем элемент input по его ID
    const value = inputValue.value; // получаем занчение из input
    
    const list = document.createElement('li'); // создаем новый элемент li
    list.classList.add('list-checkbox'); // добавляем класс к li

    const labelCheckbox = document.createElement('label'); // создаем новый элемент label
    labelCheckbox.classList.add('label-checkbox'); // добавляем класс к label

    const inputCheckbox = document.createElement('input'); // создаем новый элемент input
    inputCheckbox.classList.add('checkbox'); // добавляем класс к input
    inputCheckbox.setAttribute('type', 'checkbox'); // устанавливаем атрибут type для input
    inputCheckbox.setAttribute('id', 'checkbox-' + Date.now()); // устанавливаем уникальный id для input

    const spanCheckbox = document.createElement('span'); // создаем новый элемент span
    spanCheckbox.classList.add('checkmark'); // добавляем класс к span

    const spanText = document.createElement('span'); // создаем новый элемент span для текста
    spanText.classList.add('checkbox-text'); // добавляем класс к span для текста

    const EditIcon = document.createElement('img');
    EditIcon.classList.add('edit-icon');
    EditIcon.src = "./images/edit.svg";

    const TrashIcon = document.createElement('img');
    TrashIcon.classList.add('trash-icon');
    TrashIcon.src = "./images/trash.svg";
    TrashIcon.addEventListener('click', function(event) {
        event.stopPropagation();
        const listItem = this.closest('li'); // находим родительский li
        const noteId = listItem.dataset.noteId; // читаем ID
    DeleteNote(noteId);
});
    
    list.appendChild(labelCheckbox); // добавляем label в li
    labelCheckbox.appendChild(inputCheckbox); // добавляем input в label
    labelCheckbox.appendChild(spanCheckbox); // добавляем span в label
    labelCheckbox.appendChild(spanText); // добавляем span для текста в label   
    list.appendChild(EditIcon);
    list.appendChild(TrashIcon);



    spanText.textContent = value;
    const noteObject = {
        id: nextId,  // уникальный номер
        text: value  // текст заметки

    }

    AllNotes.push(noteObject)
    // Привязываем ID к DOM-элементу
    list.dataset.noteId = nextId;
    nextId++; // увеличиваем счётчик для следующей заметки

    const ul = document.getElementById('task-list'); // находим родительский ul на странице и добавляем туда li
    ul.append(list);
    closeNote.classList.add('hidden');
})




