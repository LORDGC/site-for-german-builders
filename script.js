function navigateWhatsApp() {
    window.open('https://api.whatsapp.com/send?phone=4917672698508', 'blank')
}

function navigateMail() {
    window.open('mailto: dibehangbrtrokenbau@gmail.com')
}

function openBurgerMenu() {
    const burger = document.getElementById('burger-content')
    burger.style.display = 'flex';
    burger.style.flexDirection = 'column';
    burger.style.gap = '60px';
    burger.style.justifyContent = 'space-between';
}

function closeBurgerMenu() {
    document.getElementById('burger-content').style.display = 'none';
}

(function() {
    const copyright = document.querySelector('.copyright');
    copyright.innerHTML = copyright.innerHTML + new Date().getFullYear();
})()