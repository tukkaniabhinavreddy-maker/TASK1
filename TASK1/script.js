document.getElementById("studentForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let dob = document.getElementById("dob").value;
    let department = document.getElementById("department").value;
    let phone = document.getElementById("phone").value;

    alert("Student Registered Successfully!\n\n" +
          "Name: " + name +
          "\nEmail: " + email +
          "\nDOB: " + dob +
          "\nDepartment: " + department +
          "\nPhone: " + phone);

});