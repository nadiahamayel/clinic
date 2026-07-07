const clinicform = document.forms['clinicform'];
let person = [];

if (localStorage.getItem("person") != null) {
    person = JSON.parse(localStorage.getItem("person"));
}

displayperson();

clinicform.onsubmit = (e) => {
    e.preventDefault();

    const persons = {
        username: clinicform.username.value,
        doctor: clinicform.doctor.value,
        time: clinicform.time.value,
        date: clinicform.date.value,
    };

    person.push(persons);
    localStorage.setItem("person", JSON.stringify(person));
    displayperson();
};

function displayperson() {
    const result = person.map((persons, index) => {
        return `
            <tr>
                <td>${persons.username}</td>
                <td>${persons.doctor}</td>
                <td>${persons.time}</td>
                <td>${persons.date}</td>
                <td><button class="btn btn-danger" onclick="removeperson(${index})"> delete</button></td>
            </tr> `
    }).join("");

    document.querySelector(".data").innerHTML = result;
}
displayperson();

const removeperson = (index) => {
    person.splice(index, 1);
    localStorage.setItem("person", JSON.stringify(person));
    displayperson();
}