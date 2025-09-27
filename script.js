document.addEventListener('DOMContentLoaded', function() {
    const list= document.querySelector("#movie-list ul")
    const forms =document.forms


    list.addEventListener("click", function (e) {
        if (e.target.className ='delete'){
            const li = e.target.parentElement;
            li.parentNode.removeChild(li)

        }
    
    })

    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (event){
        event.preventDefault()


        const value = addMovieForm.querySelector('input[type="text"]').value
        console.log(value);
        if(!value) {
            alert("Please enter a movie name!")
            console.log("Please enter a movie name!")
            return
        }

        const li = document.createElement('li') //   <li></li>
        const movieNamev = document.createElement('span')  // <span></>
        const deleteButton = document.createElement('span')  // <span></>


        movieNamev.textContent = value
        deleteButton.textContent = 'Delete'

        movieNamev.classList.add('name')
        deleteButton.classList.add('delete')


        li.appendChild(movieNamev)
        li.appendChild(deleteButton)
        list.appendChild(li)

        addMovieForm.reset()


    })

    

    


    
    
    
    
    
    })

    









