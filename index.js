document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul");
    const addMovieForm = document.forms['add-movie'];
    const input = addMovieForm.querySelector('input[type="text"]');
    const submitBtn = addMovieForm.querySelector('button');

    // track currently editing list item (if any)
    let editingLi = null;

    // a list item matching the HTML structure
    function createMovieItem(name) {
        const li = document.createElement('li');
        const movieName = document.createElement('span');
        movieName.classList.add('name');
        movieName.textContent = name;

        const controls = document.createElement('span');
        controls.classList.add('controls');

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.classList.add('edit');
        editBtn.textContent = 'edit';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.classList.add('delete');
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

        controls.appendChild(editBtn);
        controls.appendChild(deleteBtn);

        li.appendChild(movieName);
        li.appendChild(controls);

        return li;
    }

    // event for edit and delete buttons
    list.addEventListener('click', function (e) {
        // handle delete (click can be on icon or the button)
        const deleteBtn = e.target.closest('.delete');
        if (deleteBtn) {
            const li = deleteBtn.closest('li');
            if (!li) return;
            //  cancel edit mode
            if (editingLi === li) {
                editingLi = null;
                submitBtn.textContent = 'ADD';
                addMovieForm.reset();
            }
            
            li.remove();
            return;
        }

        // handle edit
        const editBtn = e.target.closest('.edit');
        if (editBtn) {
            const li = editBtn.closest('li');
            if (!li) return;
            const nameSpan = li.querySelector('.name');
            input.value = nameSpan ? nameSpan.textContent.trim() : '';
            editingLi = li;
            submitBtn.textContent = 'Save';
            input.focus();
            return;
        }
    });

    // add movie 
    addMovieForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const value = input.value.trim();
        if (!value) {
            alert('Please enter a movie name!');
            return;
        }

        if (editingLi) {
      //edit existing item
            const nameSpan = editingLi.querySelector('.name');
            if (nameSpan) nameSpan.textContent = value;
            editingLi = null;
            submitBtn.textContent = 'ADD';
            addMovieForm.reset();
            return;
        }

        // create and append new item
        const li = createMovieItem(value);
        list.appendChild(li);
        addMovieForm.reset();
    });

});