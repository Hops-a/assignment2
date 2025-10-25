// validation.js - Beginner-friendly validation functions

// Update health slider value
function updateHealthValue(value) {
    document.getElementById('healthValue').textContent = value;
}

// Convert user ID to lowercase
function convertToLowercase(field) {
    field.value = field.value.toLowerCase();
}

// Check password requirements
function checkPassword() {
    var pass = document.getElementById('password').value;
    var error = document.getElementById('passError');
    var userId = document.getElementById('userId').value.toLowerCase();
    var firstName = document.getElementById('firstName').value.toLowerCase();
    var lastName = document.getElementById('lastName').value.toLowerCase();
    
    var problems = [];
    
    // Check for uppercase letter
    var hasUpper = false;
    for (var i = 0; i < pass.length; i++) {
        if (pass[i] >= 'A' && pass[i] <= 'Z') {
            hasUpper = true;
            break;
        }
    }
    if (!hasUpper) problems.push("uppercase");
    
    // Check for lowercase letter
    var hasLower = false;
    for (var i = 0; i < pass.length; i++) {
        if (pass[i] >= 'a' && pass[i] <= 'z') {
            hasLower = true;
            break;
        }
    }
    if (!hasLower) problems.push("lowercase");
    
    // Check for number
    var hasNumber = false;
    for (var i = 0; i < pass.length; i++) {
        if (pass[i] >= '0' && pass[i] <= '9') {
            hasNumber = true;
            break;
        }
    }
    if (!hasNumber) problems.push("number");
    
    // Check for special character
    var specialChars = "!@#%^&*()-_+=\\/><.,`~";
    var hasSpecial = false;
    for (var i = 0; i < pass.length; i++) {
        if (specialChars.indexOf(pass[i]) >= 0) {
            hasSpecial = true;
            break;
        }
    }
    if (!hasSpecial) problems.push("special char");
    
    // Check length
    if (pass.length < 8) problems.push("8+ chars");
    
    // Check if password contains userId
    if (userId && pass.toLowerCase().indexOf(userId) >= 0) {
        problems.push("can't contain userId");
    }
    
    // Check if password contains first name
    if (firstName && pass.toLowerCase().indexOf(firstName) >= 0) {
        problems.push("can't contain first name");
    }
    
    // Check if password contains last name
    if (lastName && pass.toLowerCase().indexOf(lastName) >= 0) {
        problems.push("can't contain last name");
    }
    
    // Display results
    if (problems.length > 0) {
        error.textContent = "Need: " + problems.join(", ");
        error.style.color = "red";
    } else {
        error.textContent = "✓";
        error.style.color = "green";
    }
}

// Check if passwords match
function checkPasswordMatch() {
    var pass = document.getElementById('password').value;
    var confirm = document.getElementById('confirmPassword').value;
    var error = document.getElementById('confirmError');
    
    if (confirm.length > 0) {
        if (pass === confirm) {
            error.textContent = "✓ Passwords match";
            error.style.color = "green";
        } else {
            error.textContent = "Passwords do not match";
            error.style.color = "red";
        }
    } else {
        error.textContent = "";
    }
}

// Show review of form data
function reviewForm() {
    var form = document.getElementById('patientForm');
    
    // Check if form is valid
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Check passwords match
    var pass1 = document.getElementById('password').value;
    var pass2 = document.getElementById('confirmPassword').value;
    if (pass1 !== pass2) {
        alert("Passwords do not match!");
        return;
    }
    
    // Check address2 if it has content
    var address2Val = document.getElementById('address2').value;
    if (address2Val.length > 0 && address2Val.length < 2) {
        alert("ERROR: Address Line 2 must be at least 2 characters if entered");
        return;
    }
    
    // Get all form values
    var firstName = document.getElementById('firstName').value;
    var mi = document.getElementById('middleInitial').value;
    var lastName = document.getElementById('lastName').value;
    var dob = document.getElementById('dob').value;
    var patientId = document.getElementById('patientId').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var address1 = document.getElementById('address1').value;
    var address2 = document.getElementById('address2').value;
    var city = document.getElementById('city').value;
    var state = document.getElementById('state').value;
    var zip = document.getElementById('zip').value;
    var symptoms = document.getElementById('symptoms').value;
    var userId = document.getElementById('userId').value;
    var password = document.getElementById('password').value;
    var health = document.getElementById('healthScale').value;
    
    // Truncate ZIP to 5 digits if longer
    if (zip.length > 5) {
        zip = zip.substring(0, 5);
        document.getElementById('zip').value = zip;
    }
    
    // Get checked boxes
    var checkboxes = document.getElementsByName('history');
    var checkedItems = "";
    var count = 0;
    for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            if (count > 0) checkedItems += ", ";
            checkedItems += checkboxes[i].value;
            count++;
        }
    }
    if (checkedItems === "") checkedItems = "None";
    
    // Get radio button values
    var genderRadios = document.getElementsByName('gender');
    var gender = "Not specified";
    for (var i = 0; i < genderRadios.length; i++) {
        if (genderRadios[i].checked) {
            gender = genderRadios[i].value;
            break;
        }
    }
    
    var vaccinatedRadios = document.getElementsByName('vaccinated');
    var vaccinated = "Not specified";
    for (var i = 0; i < vaccinatedRadios.length; i++) {
        if (vaccinatedRadios[i].checked) {
            vaccinated = vaccinatedRadios[i].value;
            break;
        }
    }
    
    var insuranceRadios = document.getElementsByName('insurance');
    var insurance = "Not specified";
    for (var i = 0; i < insuranceRadios.length; i++) {
        if (insuranceRadios[i].checked) {
            insurance = insuranceRadios[i].value;
            break;
        }
    }
    
    // Format date
    var dobDate = new Date(dob);
    var dobFormatted = (dobDate.getMonth() + 1) + '/' + dobDate.getDate() + '/' + dobDate.getFullYear();
    
    // Check DOB is not in future
    if (dobDate > new Date()) {
        alert("ERROR: Date of birth cannot be in the future");
        return;
    }
    
    // Build review HTML
    var html = '<table style="width:100%">';
    html += '<tr><td><strong>Name:</strong></td><td>' + firstName + ' ';
    if (mi) html += mi + '. ';
    html += lastName + '</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td><strong>Date of Birth:</strong></td><td>' + dobFormatted + '</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td><strong>Patient ID:</strong></td><td>***-**-****</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td><strong>Email:</strong></td><td>' + email + '</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td><strong>Phone:</strong></td><td>' + phone + '</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td><strong>Address:</strong></td><td>' + address1 + '<br>';
    if (address2) html += address2 + '<br>';
    html += city + ', ' + state + ' ' + zip + '</td><td style="color:green">✓ pass</td></tr>';
    
    html += '<tr><td colspan="3"><hr></td></tr>';
    
    html += '<tr><td><strong>Symptoms:</strong></td><td colspan="2">';
    html += symptoms ? symptoms : 'None';
    html += '</td></tr>';
    
    html += '<tr><td><strong>Medical History:</strong></td><td colspan="2">' + checkedItems + '</td></tr>';
    
    html += '<tr><td><strong>Gender:</strong></td><td colspan="2">' + gender + '</td></tr>';
    
    html += '<tr><td><strong>Vaccinated:</strong></td><td colspan="2">' + vaccinated + '</td></tr>';
    
    html += '<tr><td><strong>Insurance:</strong></td><td colspan="2">' + insurance + '</td></tr>';
    
    html += '<tr><td><strong>Health Level:</strong></td><td colspan="2">' + health + ' / 10</td></tr>';
    
    html += '<tr><td colspan="3"><hr></td></tr>';
    
    html += '<tr><td><strong>User ID:</strong></td><td colspan="2">' + userId + '</td></tr>';
    
    html += '<tr><td><strong>Password:</strong></td><td colspan="2">' + password + ' (normally hidden)</td></tr>';
    
    html += '</table>';
    
    // Display review
    document.getElementById('reviewContent').innerHTML = html;
    document.getElementById('reviewSection').style.display = 'block';
    document.getElementById('reviewSection').scrollIntoView({ behavior: 'smooth' });
}

// Hide review section
function hideReview() {
    document.getElementById('reviewSection').style.display = 'none';
}

// Submit the form
function submitForm() {
    var form = document.getElementById('patientForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    var pass1 = document.getElementById('password').value;
    var pass2 = document.getElementById('confirmPassword').value;
    if (pass1 !== pass2) {
        alert("Passwords do not match!");
        return;
    }
    
    alert("Form submitted successfully!");
    window.location.href = "thankyou.html";
}
