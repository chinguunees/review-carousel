let huniiMedeelel = document.querySelector(".sda");
let huniiZurag = document.querySelector(".zurag");
const persons = [
  {
    id: 1,
    name: "john",
    desc: "test1",
    photo: "./images/zurag1.jpg",
  },
  {
    id: 2,
    name: "jane",
    desc: "test2",
    photo: "./images/zurag2.jpg",
  },
  {
    id: 3,
    name: "bold",
    desc: "test3",
    photo: "./images/zurag3.webp",
  },
];

let currentPersonIndex = 0;

const currentPerson = persons[currentPersonIndex];

const next = () => {
  currentPersonIndex++;
  showPerson();
};
const showPerson = () => {
  const employee = persons[currentPersonIndex];
  if (currentPersonIndex < persons.length) {
    console.log("ok");

    huniiMedeelel.innerHTML = `<div>
    <p>${employee.name}</p>
    <img src=${employee.photo} class="" style="height: 200px; border-radius: 16px" />
    <p>${employee.desc}</p>
    </div>`;
  }
};
showPerson(currentPersonIndex);

const prev = () => {
  currentPersonIndex--;
  showPerson();
};
