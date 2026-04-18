<script>
    // Form confirmation message - only for contact form submission
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission
        
        // Get form values
        var name = document.getElementById('name').value;
        var phone = document.getElementById('phone').value;
        var email = document.getElementById('email').value;
        
        // Simple validation - check if all fields are filled
        if (name && phone && email) {
            // Show the confirmation message
            var messageDiv = document.getElementById('formMessage');
            messageDiv.style.display = 'block';
            
            // Optional: Clear the form after submission
            document.getElementById('contactForm').reset();
            
            // Hide the message after 5 seconds
            setTimeout(function() {
                messageDiv.style.display = 'none';
            }, 5000);
        } else {
            alert('Please fill out all fields before submitting.');
        }
    });
</script>