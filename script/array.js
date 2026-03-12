
var appointments = ["Birthday Party", "Meeting with Manager"];

function LoadAppointments(){
    document.getElementById("lstAppointments").innerHTML = "";
    appointments.map(function(appointment){
         var option = document.createElement("option");
         option.text = appointment;
         option.value = appointment;

         document.getElementById("lstAppointments").appendChild(option);
    })

    document.getElementById("lblCount").innerHTML = `You have ${appointments.length} appointments`;

}

function bodyload(){
    LoadAppointments();
}

function AddClick(){
    var appointment = document.getElementById("txtTask").value;
    appointments.push(appointment);
    alert(`${appointment} Added to your list`);
    LoadAppointments();
    document.getElementById("txtTask").value = "";
}

function SortAsc(){
    appointments.sort();
    LoadAppointments();
}
function SortDesc(){
    appointments.sort();
    appointments.reverse();
    LoadAppointments();
}

function DeleteClick(){
    var selectedAppointment = document.getElementById("lstAppointments").value;
    var selectedIndex = appointments.indexOf(selectedAppointment);
    var choice = confirm(`Are you sure?\nWant to Delete?\n${selectedAppointment}`);
    if(choice===true){
        appointments.splice(selectedIndex,1);
        LoadAppointments();
    }
}

function ClearAll(){
    appointments.length = 0;
    LoadAppointments();
}

function EditClick(){
    document.getElementById("txtEdit").value = document.getElementById("lstAppointments").value;
}

function SaveClick(){
    var selectedAppointment = document.getElementById("lstAppointments").value;
    var selectedIndex = appointments.indexOf(selectedAppointment);
    var newAppointment = document.getElementById("txtEdit").value;
    appointments[selectedIndex] = newAppointment;
    LoadAppointments();
}

