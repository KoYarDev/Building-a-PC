const accordeon = () => {
    const contents = document.querySelectorAll('.program-line__content')
    // console.log(contents) //получили NodeListt из 6-ти элементов
    // //переберем Nodelist и поработаем с каждым из них
    // contents.forEach((elem)=>{
    // console.log(elem)
    // })
    contents.forEach((elem) => {
        const title = elem.querySelector('.program-line__title')
        const descr = elem.querySelector('.program-line__descr')
        //elem - блок, внутри которого лежит наш title и найдем тот самый title - progtamm-line...
        // console.dir(title); посмотрели все свойства для title
        // title.onclick = () => {  //onclik - свойство и у него молжет быть только одно значение
        //     console.log('title')
        // }
        // console.dir(title) теперь значение этого свойства - функция 
        title.addEventListener('click', () => {
            descr.classList.toggle('active')
        })
    })
}

accordeon()