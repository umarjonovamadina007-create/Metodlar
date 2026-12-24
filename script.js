// // let arr = [10, 3, 29, 15, 9, 12]; // [10, 20, 15, 12]

// // let filteredArr = arr.filter((item, index) =>{
// //     return item >= 10;
// // });

// // console.log(filteredArr);

// let users = [
//     {
//         name: "Ali",
//         age: 19,
//         isStudent: true,
//     },
//     {
//         name: "Vali",
//         age: 29,
//         isStudent: false,
//     },
//     {
//         name: "Jalol",
//         age: 17,
//         isStudent: true,
//     },
//     {
//         name: "Firdavs",
//         age: 12,
//         isStudent: false,
//     }
//     ]

// function renderData(users) {
//   users.forEach((item, index) => {
//     let div = document.createElement("div");

//     div.innerHTML = `
//             <h2>${index + 1}. ${item.name}</h2>
//             <p>Yoshi: ${item.age}</p>
//             <p>${item.isStudent === true ? "o'quvchi" : "o'quvchi emas"}</p>
//         `;

//     box.appendChild(div);
//   });
// }

// renderData(users);


// // let filteredusers = users.filter((item, index) => {
// //     return item.isStudent === true ;
// // })

// // console.log(filteredusers);


// // let findedUser = users.find((item, index)=> {
// //     return item.name === "Jalol" || item.age === 10;
// // });

// // console.log(findedUser);

// // let sortedUsers = users.sort((a, b) => {
// //     return a.age - b.age;
// // });

// // console.log(sortedUsers);


// // let sortedUsers = users.sort((a, b) => {
// //     return a.name.localeCompare (b.name);
// // });

// // console.log(sortedUsers);




 let users = [
      {name: "Sardor", age: 22, student: true},
      {name: "Ali", age: 18, student: true},
      {name: "Vali", age: 10, student: false},
      {name: "Jalol", age: 21, student: true},
      {name: "Akmal", age: 12, student: false}
    ];

    function showUsers() {
      let search = document.getElementById("search").value.toLowerCase();
      let age = document.getElementById("age").value;
      let status = document.getElementById("status").value;
      let sort = document.getElementById("sort").value;

      let result = users.filter(user =>
        user.name.toLowerCase().includes(search) &&
        (age == "all" || (age == "big" ? user.age > 20 : user.age < 20)) &&
        (status == "all" || (status == "student" ? user.student : !user.student))
      );

      // FIND
      let found = users.find(user => user.name.toLowerCase() == search);

      // SORT
      result.sort((a, b) =>
        sort == "az"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );

      document.getElementById("users").innerHTML =
        result.map((user, index) => `
          <div class="border-b pb-3">
            <h2 class="text-2xl font-bold">${index + 1}. ${user.name}</h2>
            <p class="mt-3">Yoshi: ${user.age}</p>
            <p class="mt-3">${user.student ? "O'quvchi" : "O'quvchi emas"}</p>
          </div>
        `).join("");

      if (search && found) {
        console.log("Topildi:", found.name);
      }
    }

    showUsers();