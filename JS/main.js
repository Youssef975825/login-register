const wrapper = document.querySelector('.wrapper');
const LoginLink = document.querySelector('.login-link');
const RegisterLink = document.querySelector('.register-link');
const Login = document.querySelector('.btnlogin');
const iconClose = document.querySelector('.icon-close');

RegisterLink.addEventListener('click', ()=> {
    wrapper.classList.add('active');
});

LoginLink.addEventListener('click', ()=> {
    wrapper.classList.remove('active');
});

Login.addEventListener('click', ()=> {
    wrapper.classList.add('active-popup');
});

iconClose.addEventListener('click', ()=> {
    wrapper.classList.remove('active-popup');
});