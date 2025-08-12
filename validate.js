document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('form');
    form.addEventListener('submit', function (event) {
        event.preventDefault(); 

        var name = document.getElementById('name').value;
        var phone = document.getElementById('phone').value;
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;

        var namePattern = /^[A-Za-z\s]+$/; 
        var phonePattern = /^\d{10}$/; 

        if (name === '' || phone === '' || email === '' || password === '') {
            alert('All fields are required.');
            return;
        }

        if (!namePattern.test(name) || name.length < 6) {
            alert('Name must contain only alphabets and be at least 6 characters long.');
            return;
        }

        if (!phonePattern.test(phone)) {
            alert('Phone number must be exactly 10 digits.');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            return;
        }

        window.location.href = 'shop.html';
    });
});
