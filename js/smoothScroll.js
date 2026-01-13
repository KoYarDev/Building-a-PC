const smoothScroll = () => {
    const navBar = document.querySelector('.header__nav');
    const links = navBar.querySelectorAll('a');

    links.forEach((link) => {//Применили метод forEach для перебора ссылок
        link.addEventListener('click', (ev) => { //повесиои обработчик событий на link
            ev.preventDefault(); //отключаем стандартное поведение браузера при клике на ссылки передав в колбек ev и применив к нему preventdefault()

            // console.log(link.getAttribute('href')); //применим getAtr к link, который возвращает значение определенного атрибута
            // console.log(document.querySelector('#work')) помещаем вместо #work запрос из предыдущей строки
            // console.log(document.querySelector(link.getAttribute('href'))) занесем это всё в переменную
            const section = document.querySelector(link.getAttribute('href'))
            // if (section) { при помощи npm seamless-scroll-polyfill сделаем наш плавный скролл кроссбраузерным
            //     section.scrollIntoView( для этого мы переделаем if под нужды скрола с сайта npm
            //         {
            //             block: "start",
            //             behavior: "smooth"
            //         })
            // }
            if (section) {
                seamless.scrollIntoView(section, {
                    behavior: "smooth",
                    block: "start",
                    inline: "center",
                });
            }
        })
    })
}

smoothScroll()