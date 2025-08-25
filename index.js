const nameInput = document.getElementById('exampleFormControlInput1');
const commentInput = document.getElementById('exampleFormControlTextarea1');
const submitButton = document.getElementById('button');
const tableBody = document.getElementById('tableBody');
const darkModeToggle = document.getElementById('dark-mode-toggle');

let comments = JSON.parse(localStorage.getItem('comments')) || [];


function addComment(name, comment) {
    const newComment = {
        id: comments.length + 1,
        name: name,
        comment: comment
    };
    comments.push(newComment);
    localStorage.setItem('comments', JSON.stringify(comments));
}


function displayComments() {
    tableBody.innerHTML = '';
    
    comments.forEach(comment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <th scope="row">${comment.id}</th>
            <td>${comment.name}</td>
            <td>${comment.comment}</td>
        `;
        tableBody.appendChild(row);
    });
}


submitButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const comment = commentInput.value.trim();

    if (!name || !comment) {
        alert('Please fill in both name and comment fields');
        return;
    }

    addComment(name, comment);
    displayComments();

    nameInput.value = '';
    commentInput.value = '';
});


if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.checked = true;
}

darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    }
});



displayComments();
