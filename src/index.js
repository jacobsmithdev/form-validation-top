import './reset.css';
import './styles.css';

const form = document.querySelector('.form');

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
    return true;
}
