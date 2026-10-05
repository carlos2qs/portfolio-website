// Find sections
const aboutSection = document.querySelector('.about-section');
const projectSection = document.querySelector('.project-section');
const contactSection = document.querySelector('.contact-section');
const emailCopy = document.querySelector('.email-copy');
const copyMessage = document.querySelector('.copy-message');

// Find menu links
const aboutLink = document.querySelector('.aboutlink');
const projectLink = document.querySelector('.projectlink');
const contactLink = document.querySelector('.contactlink');

// Find all back buttons
const backButtons = document.querySelectorAll('.backbutton');


// OPEN A SECTION
function openSection(section) {

    // Make sure old exit animation is gone
    section.classList.remove('screen-exit');

    // Show the section
    section.style.display = 'block';

    // Restart the entrance animation
    section.classList.remove('screen-enter');

    void section.offsetWidth;

    section.classList.add('screen-enter');
}


// ABOUT ME
aboutLink.addEventListener('click', function(event) {
    event.preventDefault();

    openSection(aboutSection);
});


// PROJECTS
projectLink.addEventListener('click', function(event) {
    event.preventDefault();

    openSection(projectSection);
});


// CONTACT
contactLink.addEventListener('click', function(event) {
    event.preventDefault();

    openSection(contactSection);
});


// BACK BUTTONS
backButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        const currentSection = button.closest('section');

        // Remove entrance animation
        currentSection.classList.remove('screen-enter');

        // Start exit animation
        currentSection.classList.add('screen-exit');

        // Wait until animation finishes
        setTimeout(function() {

            currentSection.style.display = 'none';

            currentSection.classList.remove('screen-exit');

        }, 700);

    });

});

// EMAIL COPY
emailCopy.addEventListener('click', function() {
    navigator.clipboard.writeText('coreasjuancarlos7@gmail.com').then(function() {
        copyMessage.textContent = 'Copied!';
        setTimeout(function() {
            copyMessage.textContent = '';
        }, 2000);
    });
});
