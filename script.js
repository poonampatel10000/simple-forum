let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost() {
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    let post = {
        title: title,
        content: content,
        date: new Date().toLocaleString()
    };

    posts.unshift(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    displayPosts();
}

function displayPosts() {
    let postDiv = document.getElementById("posts");
    postDiv.innerHTML = "";

    posts.forEach(p => {
        postDiv.innerHTML += `
            <div class="post">
                <h3>${p.title}</h3>
                <p>${p.content}</p>
                <small>${p.date}</small>
            </div>
        `;
    });
}

displayPosts();
