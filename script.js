function openDetails(title, description) {
    const modal = document.getElementById('detailsModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');

    if (modal && modalTitle && modalDescription) {
        modalTitle.innerText = title;
        modalDescription.innerText = description;
        modal.style.display = 'flex';
    }
}

function closeDetails() {
    const modal = document.getElementById('detailsModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

window.addEventListener('click', function(event) {
    const modal = document.getElementById('detailsModal');
    if (event.target === modal) {
        closeDetails();
    }
});

document.addEventListener('DOMContentLoaded', function() {

    const hamburger = document.getElementById('hamburgerToggle');
    const navLinks = document.getElementById('navLinksMenu');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', function() {
        if (scrollTopBtn) {
            if (window.scrollY > 250) {
                scrollTopBtn.style.display = 'block';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const contactForm = document.getElementById('skillBridgeForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            let isValid = true;

            const nameInput = document.getElementById('fullName');
            const emailInput = document.getElementById('emailAddress');
            const messageInput = document.getElementById('userMessage');

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');
            const successNotice = document.getElementById('formSuccessMessage');

            if (nameError) nameError.style.display = 'none';
            if (emailError) emailError.style.display = 'none';
            if (messageError) messageError.style.display = 'none';
            if (successNotice) successNotice.style.display = 'none';

            // Full Name Validation
            if (nameInput && nameInput.value.trim() === '') {
                if (nameError) {
                    nameError.innerText = 'Please enter your full name.';
                    nameError.style.display = 'block';
                }
                isValid = false;
            }

            // Email Validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput && !emailPattern.test(emailInput.value.trim())) {
                if (emailError) {
                    emailError.innerText = 'Please provide a valid email address.';
                    emailError.style.display = 'block';
                }
                isValid = false;
            }

            // Message Validation
            if (messageInput && messageInput.value.trim().length < 10) {
                if (messageError) {
                    messageError.innerText = 'Message must be at least 10 characters long.';
                    messageError.style.display = 'block';
                }
                isValid = false;
            }

            // Web3Forms API Integration
            if (isValid) {
                if (successNotice) {
                    successNotice.style.color = '#333';
                    successNotice.innerText = 'Sending message...';
                    successNotice.style.display = 'block';
                }

                const formData = new FormData(contactForm);

                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                })
                .then(async (response) => {
                    let json = await response.json();
                    if (response.status === 200) {
                        if (successNotice) {
                            successNotice.style.color = 'green';
                            successNotice.innerText = 'Thank you! Your inquiry has been sent to the Skill Bridge student team.';
                        }
                        contactForm.reset();
                    } else {
                        if (successNotice) {
                            successNotice.style.color = 'red';
                            successNotice.innerText = json.message || 'Submission failed. Please try again.';
                        }
                    }
                })
                .catch(error => {
                    if (successNotice) {
                        successNotice.style.color = 'red';
                        successNotice.innerText = 'Something went wrong! Please check your network connection.';
                    }
                });
            }
        });
    }
});