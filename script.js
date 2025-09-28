// Get the movie list and form elements
const movieList = document.getElementById('movie-ul');
const movieInput = document.getElementById('movie-input');
const addBtn = document.getElementById('add-btn');

// Function to add a movie to the list
function addMovie(movieName) {
    const li = document.createElement('li');
    const nameSpan = document.createElement('span');
    nameSpan.classList.add('name');
    nameSpan.textContent = movieName;

    const deleteSpan = document.createElement('span');
    deleteSpan.classList.add('delete');
    deleteSpan.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';

    li.appendChild(nameSpan);
    li.appendChild(deleteSpan);

    movieList.appendChild(li);

    // Add event listener to the delete button
    deleteSpan.addEventListener('click', () => {
        movieList.removeChild(li);
    });
}

// Add event listener to the add button
addBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const movieName = movieInput.value;
    if (movieName) {
        addMovie(movieName);
        movieInput.value = '';
    }
});

// Add event listeners to the existing delete buttons
const deleteBtns = document.querySelectorAll('.delete');
deleteBtns.forEach((deleteBtn) => {
    deleteBtn.addEventListener('click', () => {
        deleteBtn.parentNode.parentNode.removeChild(deleteBtn.parentNode);
    });
});
    









