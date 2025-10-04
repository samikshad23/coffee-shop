document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.getElementById('contact-form');

   
    form.addEventListener('submit', function(event) {
        event.preventDefault();  
        
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        
        if (!name || !email || !message) {
            alert("All fields are required.");
            return;  
        }

        
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        
        alert("Message sent successfully!");

        
        form.reset();
    });
});
