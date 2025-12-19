if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

var itemList = document.getElementById("notes");
var noNotesMsg = document.getElementById("no-notes");

function updateVisibility() {
  if (itemList.children.length > 0) {
    noNotesMsg.style.display = "none";
  } else {
    noNotesMsg.style.display = "block";
  }
}

let createNote = (noteTitle, noteBody) => {
  var li = document.createElement("li");
  var a = document.createElement("a");
  var h2 = document.createElement("h2");
  var p = document.createElement("p");
  var xButton = document.createElement("button");

  xButton.classList.add("delete");
  xButton.innerText = "X";
  
  h2.innerText = noteTitle;
  p.innerText = noteBody;
  
  h2.contentEditable = "true";
  p.contentEditable = "true";

  let oldTitle = noteTitle;

  h2.addEventListener("blur", () => {
    let newTitle = h2.innerText.trim();
    if (newTitle !== oldTitle && newTitle !== "") {
      window.localStorage.removeItem(oldTitle);
      window.localStorage.setItem(newTitle, p.innerText);
      oldTitle = newTitle;
    }
  });

  p.addEventListener("blur", () => {
    window.localStorage.setItem(h2.innerText, p.innerText);
  });

  a.appendChild(h2);
  a.appendChild(xButton);
  a.appendChild(p);
  a.setAttribute("href", "#");
  li.appendChild(a);
  itemList.appendChild(li);
  
  updateVisibility();
};

let createNoteFromInput = (e) => {
  e.preventDefault();
  var noteTitle = document.getElementById("new-note-title-input").value;
  var noteBody = document.getElementById("new-note-body-input").value;

  if (!noteTitle || !noteBody) {
    alert("Both Title and body must be provided");
    return;
  }

  document.getElementById("new-note-title-input").value = "";
  document.getElementById("new-note-body-input").value = "";

  while (window.localStorage.getItem(noteTitle)) {
    noteTitle = noteTitle + "-1";
  }

  window.localStorage.setItem(noteTitle, noteBody);
  createNote(noteTitle, noteBody);
};

function removeItem(e) {
  if (e.target.classList.contains("delete")) {
    const title = e.target.previousElementSibling.innerText;

    Swal.fire({
      title: 'Delete?',
      text: `Remove "${title}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {
        var li = e.target.parentElement.parentElement;
        itemList.removeChild(li);
        window.localStorage.removeItem(title);
        updateVisibility();
      }
    });
  }
}

itemList.addEventListener("click", removeItem);

Object.keys(localStorage).forEach(key => {
  if (key !== "count" && key !== "loglevel") {
    createNote(key, localStorage.getItem(key));
  }
});

updateVisibility();

document.getElementById("inputForm").addEventListener("submit", createNoteFromInput);