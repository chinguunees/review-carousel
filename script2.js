let huniiMedeelel = document.querySelector(".sda");
let huniiZurag = document.querySelector(".zurag");
const persons = [
  {
    id: 1,
    name: "Susan Smith",
    desc: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four collar toast everyday carry.",
    photo: "./images/zurag1.jpg",
    job: "Web Developer",
  },
  {
    id: 2,
    name: "Elon Musk",
    desc: "Elon Reeve Musk (born June 28, 1971) is a businessman and entrepreneur known for his leadership of Tesla, SpaceX, X, and xAI. Musk has been the wealthiest person in the world since 2021; as of December 2025, Forbes estimates his net worth to be around $754 billion.",
    photo: "./images/zurag2.avif",
    job: "UX Designer",
  },
  {
    id: 3,
    name: "Chinguun Uganbayar",
    desc: "I’m Chinguun, 29 years old, currently working at Unitel. I’m passionate about technology, digital projects, and modern media. I enjoy working on ideas that combine creativity with practical impact and continuous improvement.",
    photo: "./images/zurag3.png",
    job: "Graphic Designer",
  },
  {
    id: 4,
    name: "Linus Torvalds",
    desc: "Linus Benedict Torvalds (born 28 December 1969) is a Finnish and American software engineer who is the creator and lead developer of the Linux kernel since 1991. He also created the distributed version control system Git.",
    photo: "./images/zurag4.png",
    job: "System Engineer",
  },
  {
    id: 5,
    name: "Baatarvan Tumurbaatar",
    desc: "I’m @Baatarvant, and here’s a little about me: 🌟 Passionate About: Building innovative apps, problem-solving, and teaching coding 🤝 Open To Collaborate On: Open-source projects, coding tutorials, and community-driven initiatives 📬 Reach Me At: baatarvant@gmail.com",
    photo: "./images/zurag5.png",
    job: "System Engineer",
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

    huniiMedeelel.innerHTML = `<div class="Card">
    <img class="zuragnuud" src=${employee.photo} class="" style="height: 200px; width: 200px; border-radius: 99px" />
    <div class="sdawe"><p>${employee.name}</div><div class="gulug"><p>${employee.job}</p></div>
    <p class="goliinText">${employee.desc}</p>
    </div>`;
  }
};
showPerson(currentPersonIndex);

const prev = () => {
  currentPersonIndex--;
  showPerson();
};
