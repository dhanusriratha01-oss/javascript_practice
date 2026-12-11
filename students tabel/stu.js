//get students
let students=[]
let button = document.getElementById("add");
let button1 = document.getElementById("load");
let message=document.getElementById("message")
let table = document.getElementById("tbody");
button1.addEventListener("click",getStudents);
async function getStudents() {
    
    try {
        message.textContent = "Loading...";
        let response = await fetch("http://192.168.29.107:8080/api/students");

        if (!response.ok) {
            throw new Error("Unable to load student data");
        }

         students = await response.json();

        let rows = "";

        students.forEach(function(student) {
       
            rows += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.department}</td>
                    <td>${student.age}</td>
                    <td>${student.mark}</td>
                    <td>${student.fees}</td>
                    <td>${student.status}</td>
                    <td><button onclick="editingrows('${student.id}')">Edit</button>
                    <button onclick="deletestudent('${student.id}')">Delete</button></td>
                </tr>
            `;

        });
        

        table.innerHTML = rows;
        totalStudents();
        totalFees();
        message.textContent = "Students loaded successfully!";

    }

    catch(error) {

       message.textContent = error.message;

       console.log(error);

    }

}


//edit students
let editingId=null;
function editingrows(id){
    let student=students.find(function(s){
        return s.id===id;
        
    });
    if(!student){
    return

}

editingId=student.id;
document.getElementById("name").value=student.name
document.getElementById("Department").value=student.department
document.getElementById("Age").value=student.age
document.getElementById("Mark").value=student.mark
document.getElementById("fee").value=student.fees
document.getElementById("Status").value=student.status
    studentform.style.display = "block";
}
let save = document.getElementById("bt");
// save.addEventListener("click",updatestudent);
async function updatestudent(){
    let student={
        name:document.getElementById("name").value,
        department:document.getElementById("Department").value,
        age:Number(document.getElementById("Age").value),
        mark:Number(document.getElementById("Mark").value),
        fees:Number(document.getElementById("fee").value),
        status:document.getElementById("Status").value,
    };
    try{
        let response = await fetch(
            `http://192.168.29.107:8080/api/students/${editingId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(student)
            }
        );
        if (!response.ok) {
            let errorData = await response.text();

            console.log("Status:", response.status);
            console.log("Backend response:", errorData);

          throw new Error("Unable to update student: " + errorData);
}

        

        
        studentform.style.display = "none";

        editingId = null;

        await getStudents();

    }

    catch(error) {

        message.textContent = error.message;

        console.log(error);

    }

}

//add student

button.addEventListener("click",function(){
    document.getElementById("name").value = "";
    document.getElementById("Department").value = "";
    document.getElementById("Age").value = "";
    document.getElementById("Mark").value = "";
    document.getElementById("fee").value = "";
    document.getElementById("Status").value = "";

    editingId = null;

    studentform.style.display = "block";

});

save.addEventListener("click", function() {

    if (editingId === null) {
        addstudent();
    } else {
        updatestudent();
    }

});
async function addstudent() {

    let student = {
        name: document.getElementById("name").value,
        department: document.getElementById("Department").value,
        age: Number(document.getElementById("Age").value),
        mark: Number(document.getElementById("Mark").value),
        fees: Number(document.getElementById("fee").value),
        status: document.getElementById("Status").value
    };

    try {

        let response = await fetch(
            "http://192.168.29.107:8080/api/students",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(student)
            }
        );

        if (!response.ok) {
            let errorData = await response.text();
            console.log("Backend response:", errorData);

            throw new Error("Unable to add student: " + errorData);
        }

        message.textContent = "Student added successfully!";

        studentform.style.display = "none";

        await getStudents();

    } catch(error) {

        message.textContent = error.message;
        console.log(error);

    }
}

//delete student

async function deletestudent(id) {

    try {

        let response = await fetch(
            `http://192.168.29.107:8080/api/students/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            let errorData = await response.text();
            console.log("Backend response:", errorData);

            throw new Error("Unable to delete student");
        }

        message.textContent = "Student deleted successfully!";

        await getStudents();

    } catch(error) {

        message.textContent = error.message;

        console.log(error);

    }
}


//search by name

let sr=document.getElementById("searching");
let searching = document.getElementById("searching");
sr.addEventListener("click",searchstudent)
function searchstudent() {

    let searchvalue = searching.value.toLowerCase();

    let filteredstudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(searchvalue);

    });

    displayStudents(filteredstudents);
}
function displayStudents(studentlist) {

    let rows = "";

    studentlist.forEach(function(student) {

        rows += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.department}</td>
                <td>${student.age}</td>
                <td>${student.mark}</td>
                <td>${student.fees}</td>
                <td>${student.status}</td>
                <td>
                    <button onclick="editingrows('${student.id}')">Edit</button>
                    <button onclick="deletestudent('${student.id}')">Delete</button>
                </td>
            </tr>
        `;

    });

    table.innerHTML = rows;
}
//search by department

let dep = document.getElementById("dep");
let searchdep = document.getElementById("searchdep");

searchdep.addEventListener("click", searchDepartment);

function searchDepartment() {

    let searchvalue = dep.value.toLowerCase();

    let filteredstudents = students.filter(function(student) {

        return student.department.toLowerCase().includes(searchvalue);

    });

    displayStudents(filteredstudents);
}

//add total students

function totalStudents() {

    let count = students.length;

    document.getElementById("total").textContent = count;

}

//total fees
function totalFees() {

    let fees = students.reduce(function(total, student) {

        return total + Number(student.fees);

    }, 0);

    document.getElementById("totalfees").textContent = fees;

}














































