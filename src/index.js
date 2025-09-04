import './reset.css';
import './styles.css';

const form = document.querySelector('.form');

const email = document.querySelector('#email');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const validData = checkFormInputs();

    if (validData) {
        console.log('success! form submitted');
    } else {
        console.log('FAILURE: form not submitted');
    }
});

function checkFormInputs() {
    if (!isEmailValid()) return false;
    return true;
}

function isEmailValid() {
    if (!email.value) {
        console.log('Please enter an email address.');
        return false;
    }
    if (email.validity.typeMismatch) {
        console.log('Invalid email address:');
        console.log(email.validationMessage);
        return false;
    }

    console.log('Email address validated!');

    return true;
}
