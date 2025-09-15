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

const emailError = document.querySelector('#email-error');
const pwdError = document.querySelector('#pwd-error');
const confirmPwdError = document.querySelector('#confirm-pwd-error');
const countryError = document.querySelector('#country-error');
const postalCodeError = document.querySelector('#postal-code-error');

email.addEventListener('input', () => {
    if (isEmailValid()) {
        emailError.textContent = '';
    } else {
        emailError.textContent = email.validationMessage;
    }
});

pwd.addEventListener('input', () => {
    if (isPwdValid()) {
        pwdError.textContent = '';
    } else {
        pwdError.textContent = pwd.validationMessage;
    }
});

confirmPwd.addEventListener('input', () => {
    if (isConfirmPwdValid()) {
        confirmPwdError.textContent = '';
    } else {
        confirmPwdError.textContent = confirmPwd.validationMessage;
    }
});

country.addEventListener('input', () => {
    if (isCountryValid()) {
        countryError.textContent = '';
    } else {
        countryError.textContent = country.validationMessage;
    }
});

postalCode.addEventListener('input', () => {
    if (isPostalCodeValid()) {
        postalCodeError.textContent = '';
    } else {
        postalCodeError.textContent = postalCode.validationMessage;
    }
});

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
    email.setCustomValidity('');

    if (!email.value) {
        email.setCustomValidity('Please enter an email address.');
        return false;
    }
    if (email.validity.typeMismatch) {
        email.setCustomValidity(email.validationMessage);
        return false;
    }

    return true;
}

function isPwdValid() {
    pwd.setCustomValidity('');

    const hasSymbol = /\W/;
    const hasLowercase = /[a-z]/;
    const hasUppercase = /[A-Z]/;
    const hasNumber = /\d/;

    const value = pwd.value;

    if (!pwd.value) {
        pwd.setCustomValidity('Please enter a password.');
        return false;
    }
    if (!hasSymbol.test(value)) {
        pwd.setCustomValidity('Password must have at least 1 symbol.');
        return false;
    }
    if (!hasLowercase.test(value)) {
        pwd.setCustomValidity(
            'Password must have at least 1 lowercase letter.'
        );
        return false;
    }
    if (!hasUppercase.test(value)) {
        pwd.setCustomValidity(
            'Password must have at least 1 uppercase letter.'
        );
        return false;
    }
    if (!hasNumber.test(value)) {
        pwd.setCustomValidity('Password must have at least 1 number.');
        return false;
    }
    if (value.length < 8) {
        pwd.setCustomValidity('Password must be at least 8 characters long.');
        return false;
    }

    return true;
}

function isConfirmPwdValid() {
    confirmPwd.setCustomValidity('');

    const value = confirmPwd.value;

    if (!value) {
        confirmPwd.setCustomValidity('Please confirm your password.');
        return false;
    }
    if (value !== pwd.value) {
        confirmPwd.setCustomValidity('Passwords must match.');
        return false;
    }

    return true;
}

function isCountryValid() {
    country.setCustomValidity('');

    const value = country.value;

    if (!value) {
        country.setCustomValidity('Please select a country.');
        countryError.textContent = country.validationMessage;
        return false;
    }

    const countryCodes = countriesList.map((countryObj) => countryObj.alpha2);

    if (!countryCodes.includes(value) && value !== 'null') {
        country.setCustomValidity('Country could not be found in list.');
        countryError.textContent = country.validationMessage;
        return false;
    }

    return true;
}

function isPostalCodeValid() {
    postalCode.setCustomValidity('');

    const value = postalCode.value;
    const countryCode = country.value;

    // If a regex format for the postal code exists,
    // use it - otherwise, set it to null
    const postalCodeRegex = postalCodes[countryCode]
        ? new RegExp(`^${postalCodes[countryCode]}$`)
        : null;

    // If country requires postal code, but no value is present to verify
    if (!value && postalCodeRegex) {
        postalCode.setCustomValidity('Please enter a postal code.');
        postalCodeError.textContent = country.validationMessage;
        return false;
    }

    // If value does not match specified format
    if (value && postalCodeRegex && !postalCodeRegex.test(value)) {
        postalCode.setCustomValidity('Postal code must match country format.');
        postalCodeError.textContent = country.validationMessage;
        return false;
    }

    return true;
}
