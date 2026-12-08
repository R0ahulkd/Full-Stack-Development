function renderCards() {
  let body = document.getElementById("my-body");

  let arr = [
    {
      heading: "My Heading 1",
      text: "This is some text 1",
    },
    {
      heading: "My Heading 2",
      text: "This is some text 2",
    },
    {
      heading: "My Heading 3",
      text: "This is some text 3",
    },
  ];

  arr.map((item, i) => {
    // body.innerHTML += `
    //     <div class="card">
    //         <h1>${item.heading}</h1>
    //         <p>${item.text}</p>
    //     </div>
    //     `

    //2nd Method to do this
    let myCard = document.createElement("div");
    myCard.setAttribute("class", "my-card");

    myCard.setAttribute("id", `my-card-${i}`);

    let heading = document.createElement("h1");
    heading.textContent = item.heading;
    let text = document.createElement("p");
    text.textContent = item.text;

    myCard.appendChild(heading);
    myCard.appendChild(text);

    myCard.addEventListener("click", () => myFnc(i));

    body.appendChild(myCard);
  });

  function myFnc(i) {
    console.log("element number", i, " was clicked!");
    console.log(arr[i]);

    let cardClick = document.getElementById(`my-card-${i}`);
    cardClick.style.backgroundColor = "black";
  }
}

renderCards();
renderCards();