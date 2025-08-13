//Set Type of Sercvices
function setSelectType(value){
    value = parseInt(value);
    switch (value) {
        case 1:
        case 2:
        case 3:
            document.getElementById('label-serv').textContent = "Treatment Services";
            break;
        case 4:
        case 5:
            document.getElementById('label-serv').textContent = "Cosmetic Services";
            break;
        case 6:
            document.getElementById('label-serv').textContent = "Diagnostic Services";
            break;
        default:
            document.getElementById('label-serv').textContent = "Select Services";
    }
}

// For Choosing the Srevice from procedure Cards
document.querySelectorAll('.procedure-card').forEach(card => {
    card.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        setSelectType(value); 
        document.getElementById('select-serv').value = value;
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    });
});

//Function to Book Appointment
function bookAppointment(event) {
    event.preventDefault();
    let userFirstName = document.querySelector('#first-name');
    let userLastName = document.querySelector('#last-name');
    let userFullName = `${userFirstName.value.trim()} ${userLastName.value.trim()}`.trim();
    let userPhone = document.querySelector('#phone');
    let userEmail = document.querySelector('#email');
    let userDate = document.querySelector('#date');
    let userTime = document.querySelector('#time');
    let userService = document.querySelector('#select-serv');
    
    let requestsArray = getUsersFromLocalStorage();

    const request ={
        "id": Date.now(),
        "fullName": userFullName,
        "phone": userPhone.value,
        "email": userEmail.value,
        "date": userDate.value,
        "time": userTime.value,
        "service": servicesName(userService.value),
        "state": 2 
    }

    requestsArray.push(request);
    localStorage.setItem("requests",JSON.stringify(requestsArray));
    alert("Success");
    document.querySelector('form').reset();
    setSelectType(0);
}


function servicesName(servNumber) {
    value = parseInt(servNumber);
    switch (value) {
        case 1:
            return "Dental Implants";
        case 2:
            return "Braces & Implants";
        case 3:
            return "Root Canals";
        case 4:
            return "Cosmetic Dentistry";
        case 5:
            return "Teeth Whitening";
        case 6:
            return "Dental X-Rays";
        default:
            return "Undefinded";
    }
}

//Function to check login data
function adminLogin() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const adminEmail = "admin@gmail.com";
    const adminPassword = "123456789";

    if (email === adminEmail && password === adminPassword) {
        localStorage.setItem("isAdmin", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong email or password. Please try again.");
    }

    return false;
}

//function to returns users from local Storage 
function getUsersFromLocalStorage() {
    return JSON.parse(localStorage.getItem("requests")) || [];
}

//Funtction to Return Filtered Arrays pendded, accepted, and rejected
function filterBookingRequest(penddingRequestArray, acceptedRequestArray, rejectedRequestArray) {
    let requestArray = getUsersFromLocalStorage();
    for (let i = 0; i < requestArray.length; i++) {
        if(requestArray[i].state === 0){
            rejectedRequestArray.push(requestArray[i]);
        }
        else if(requestArray[i].state === 1){
            acceptedRequestArray.push(requestArray[i]);
        }
        else{
            penddingRequestArray.push(requestArray[i]);
        }
    }
    let penddedRequestNumber = document.querySelector('#total-number-pending');
    let acceptedRequestNumber = document.querySelector('#total-number-confirmed'); 
    let rejectedRequestNumber = document.querySelector('#total-number-rejected');
    let totalRequestNumber = document.querySelector('#total-number-booking');
    penddedRequestNumber.innerText = penddingRequestArray.length;
    acceptedRequestNumber.innerText = acceptedRequestArray.length;
    rejectedRequestNumber.innerText = rejectedRequestArray.length;
    totalRequestNumber.innerText = requestArray.length;
}

//Function to call filterBookingRequest function and call functions to Display Data in tables
function prepareToDisplayRequest() {
    let requestArrayAccepted = [];
    let requestArrayPendding = [];
    let requestArrayRejected = [];

    filterBookingRequest(requestArrayPendding, requestArrayAccepted, requestArrayRejected);

    displayPenddingData(requestArrayPendding);
    displayAcceptedData(requestArrayAccepted);
    displayRejectedData(requestArrayRejected);
}

//Function to display the table when it doesn't have any Data
function displayNoData(table){
        table.innerHTML=`
        <tr class="no-data-fallback accepted-data" id="no-data-row">
            <td colspan="8" class="no-data-row">
                <div>
                    <div class="no-data-text">                                        
                        <h3>
                            <i class="bi bi-inbox no-data-icon"></i>
                            No bookings available
                        </h3>
                    </div>
                    <p class="text-muted mt-2">Booking data will appear here when available in localStorage</p>
                </div>
            </td>
        </tr>
        `;
}

//Function to display the Pendded Booking in its table
function displayPenddingData(requestArrayPendding) {
    let tablePendded = document.querySelector('#pendded-tbody');
    tablePendded.innerHTML=``;
    
    if (requestArrayPendding.length === 0) {
        displayNoData(tablePendded);
        return;
    }
    else{
        requestArrayPendding.forEach(element => {
            tablePendded.innerHTML+=`
                        <tr class="sample-row">
                            <td><strong>${element.fullName}</strong></td>
                            <td>${element.email}</td>
                            <td>${element.phone}</td>
                            <td>${element.date}</td>
                            <td>${element.time}</td>
                            <td>${element.service}</td>
                            <td>
                                <span class="status-badge status-pending">Pending</span>
                            </td>
                            <td>
                            <div class="action-buttons d-flex gap-2">
                                <button class="btn-booking btn-confirm btn-sm" data-booking-id="${element.id}" onclick="confirmBooking(this.getAttribute('data-booking-id'))">
                                    <i class="bi bi-check-lg"></i>
                                </button>
                                <button class="btn-booking btn-reject btn-sm" data-booking-id="${element.id}" onclick="rejectBooking(this.getAttribute('data-booking-id'))">
                                    <i class="bi bi-trash"></i>
                                </button>
                            </div>
                            </td>
                        </tr>
            `;
        })
        return;
    }
}

//Function to display the Accepted Booking in its table
function displayAcceptedData(requestArrayAccepted) {
    let tableAccecpted = document.querySelector('#accepted-tbody');
    tableAccecpted.innerHTML=``;
    
    if (requestArrayAccepted.length === 0) {
        displayNoData(tableAccecpted);
        return;
    }
    else{
        requestArrayAccepted.forEach(element => {
            tableAccecpted.innerHTML+=`
                        <tr class="sample-row">
                            <td><strong>${element.fullName}</strong></td>
                            <td>${element.email}</td>
                            <td>${element.phone}</td>
                            <td>${element.date}</td>
                            <td>${element.time}</td>
                            <td>${element.service}</td>
                            <td>
                                <span class="status-badge status-confirmed">Confirmed</span>
                            </td>
        `;
        });
        return;
    }
}

//Function to display the Rejected Booking in its table
function displayRejectedData(requestArrayRejected) {
    let tableRejected = document.querySelector('#rejected-tbody');
    tableRejected.innerHTML=``;
    if (requestArrayRejected.length === 0) {
        displayNoData(tableRejected);
        return;
    }
    else{
        requestArrayRejected.forEach(element => {
            tableRejected.innerHTML+=`
                        <tr class="sample-row">
                            <td><strong>${element.fullName}</strong></td>
                            <td>${element.email}</td>
                            <td>${element.phone}</td>
                            <td>${element.date}</td>
                            <td>${element.time}</td>
                            <td>${element.service}</td>
                            <td>
                                <span class="status-badge status-rejected">Rejected</span>
                            </td>
        `;
        });
        return;
    }
}

//Function to confirm the request 
function confirmBooking(requestId){
    let requestArray = getUsersFromLocalStorage();
    for (let i = 0; i < requestArray.length; i++) {
        if(requestArray[i].state === 2 && requestId == requestArray[i].id){
            requestArray[i].state = 1;
            break;
        }
    }
    resetRequestArray(requestArray);
}

//Function to reject the request 
function rejectBooking(requestId){
    let requestArray = getUsersFromLocalStorage();
    for (let i = 0; i < requestArray.length; i++) {
        if(requestArray[i].state === 2 && requestId == requestArray[i].id){
            requestArray[i].state = 0;
        }
    }
    resetRequestArray(requestArray);
}

//Function to revalue the array requests 
function resetRequestArray(arr) {
    localStorage.setItem("requests",JSON.stringify(arr));
    prepareToDisplayRequest();
}

//Function to Logout that makes isAdmin in local storage is false
function logoutFromDashboard(){
    localStorage.setItem("isAdmin", "false");
}