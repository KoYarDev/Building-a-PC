const sendForm = () => {
    const form = document.querySelector('.modal');

    form.addEventListener('submit', (ev) => {
        ev.preventDefault()

        const text = form.querySelector('input[type="text"]');
        const tel = form.querySelector('input[type="tel"]');
        const email = form.querySelector('input[type="email"]');

        const sendObj = {
            name: text.value,
            phone: tel.value,
            email: email.value,
        }
        //  МЕТОД POST  
        fetch('https://jsonplaceholder.typicode.com/posts', {//передаем объект настроек
            method: 'POST',
            body: JSON.stringify(sendObj),  // то самое свойство в котором мы отправляем формы, чаще всего наш объект надо превратить в строку JSON.stingify
            headers: {                      //если сервер не увидет headers - он не примет данные
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then((response) => response.json())
            .then((json) => console.log(json))// ответ от сервера
            .finally(() => {
                console.log('Форма очищена!');

            })



    })
    //Метод feth работает по умолчанию в режиме GET
    //     fetch('https://jsonplaceholder.typicode.com/todos/4')//1. Запросили 4 элемент массива списка todo list
    //         .then(response => {
    //             if (response.status === 404) { // 5. делаем проверку для переъватчика ошибок
    //                 throw new Error('Not found!') // 6. выкинем ошибку, отобразив текст not found
    //             }
    //             return response.json()//2. передает следуюзему then по цепочке видоизмененные данные 7. код дальше не прочитался изза throw new Error
    //         })
    //         .then(data => {    //3. данный метод принял данные и вывел их в консоль, даже если мы передадим несуществующий элемент в данный метод,
    //             console.log(data); //он отработает, но с ошибкой, чтобы он не сработал нужен перехватчик ошбок .catch
    //         })
    //         .catch(error => { // 4. метод error 
    //             console.warn(error.message); //8. раскрыли ощтбку в виде строки
    //         })
    //         .finally(() => {
    //             console.log('finally'); // данный метод отработает в люьом случае
    //         })
    // })

}

sendForm()