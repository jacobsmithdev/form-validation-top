import './reset.css';
import './styles.css';
import countriesList from './countries.json';
import postalCodes from './postalCodes.json';

const form = document.querySelector('.form');

const email = document.querySelector('#email');
const pwd = document.querySelector('#pwd');
const confirmPwd = document.querySelector('#confirm-pwd');
const country = document.querySelector('#country');
const postalCode = document.querySelector('#postal-code');

countriesList.forEach((countryObj) => {
    const option = document.createElement('option');
    option.classList.add('form-section__option');

    option.textContent = countryObj.name;
    option.value = countryObj.alpha2;
    country.append(option);
});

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
    if (!isPwdValid()) return false;
    if (!isConfirmPwdValid()) return false;
    if (!isCountryValid()) return false;
    if (!isPostalCodeValid()) return false;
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

function isPwdValid() {
    const hasSymbol = /\W/;
    const hasLowercase = /[a-z]/;
    const hasUppercase = /[A-Z]/;
    const hasNumber = /\d/;

    const value = pwd.value;

    if (!pwd.value) {
        console.log('Please enter a password.');
        return false;
    }
    if (!hasSymbol.test(value)) {
        console.log('Password must have at least 1 symbol.');
        return false;
    }
    if (!hasLowercase.test(value)) {
        console.log('Password must have at least 1 lowercase letter.');
        return false;
    }
    if (!hasUppercase.test(value)) {
        console.log('Password must have at least 1 uppercase letter.');
        return false;
    }
    if (!hasNumber.test(value)) {
        console.log('Password must have at least 1 number.');
        return false;
    }
    if (value.length < 8) {
        console.log('Password must be at least 8 characters long.');
        return false;
    }

    console.log('Password validated!');
    return true;
}

function isConfirmPwdValid() {
    const value = confirmPwd.value;

    if (!value) {
        console.log('Please confirm your password.');
        return false;
    }
    if (value !== pwd.value) {
        console.log('Passwords must match.');
        return false;
    }

    console.log('Confirm password validated!');
    return true;
}

function isCountryValid() {
    const value = country.value;

    if (!value) {
        console.log('Please select a country.');
        return false;
    }

    const countryCodes = countriesList.map((countryObj) => countryObj.alpha2);

    if (!countryCodes.includes(value) && value !== 'null') {
        console.log('Country could not be found in list.');
        return false;
    }

    return true;
}

function isPostalCodeValid() {
    const value = postalCode.value;
    const countryCode = country.value;

    // If a regex format for the postal code exists,
    // use it - otherwise, set it to null
    const postalCodeRegex = postalCodes[countryCode]
        ? new RegExp(`^${postalCodes[countryCode]}$`)
        : null;

    // If country requires postal code, but no value is present to verify
    if (!value && postalCodeRegex) {
        console.log('Please enter a postal code.');
        return false;
    }

    // If value does not match specified format
    if (value && postalCodeRegex && !postalCodeRegex.test(value)) {
        console.log('Postal code must match country format.');
        return false;
    }

    return true;
}
