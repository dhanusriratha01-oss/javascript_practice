let students = [ { id: 1, name: "Rajan", department: "Computer Science", age: 21, mark: 85, status: "active" }, 
    { id: 2, name: "Priya", department: "Information Technology", age: 20, mark: 90, status: "active" },
     { id: 3, name: "Kumar", department: "Computer Science", age: 22, mark: 65, status: "active" },
      { id: 4, name: "Divya", department: "Electronics", age: 21, mark: 75, status: "inactive" },
     { id: 5, name: "Arun", department: "Information Technology", age: 20, mark: 95, status: "active" } ]; 

    students.forEach(function(s){
    console.log(s.name);
    });
    
    
    students.forEach(function(stu){
    if(stu.status==="active"){
        console.log(stu);
        }
    });
    
    for(let i=1; i<=5; i++){
        console.log(i)
    }

    students.forEach(function(details){
        if(details.id===3){
            console.log(details);
        }
    });

            students.push({id: 6,
             name: "Suresh",
             department: "Computer Science",
             age: 21,
             mark: 88,
             status: "active" });
             console.log(students);

        students.find(function(idd){
        if(idd.id===3){
            idd.age=23,
            idd.mark=80
       }
       })
       console.log(students);

       let d = students.filter(function(del){
        return(del.id!=2)
       })
       console.log(d);

       
    
    
    

    
    




    
    
    

       
        



   
