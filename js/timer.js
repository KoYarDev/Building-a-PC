const timer = () => {
    const daysBlock = document.querySelector('.timer__days')
    const hourBlock = document.querySelector('.timer__hours')
    const minutesBlock = document.querySelector('.timer__minutes')
    const secondsBlock = document.querySelector('.timer__seconds')

    let interval;//в переменную занесем метод setInterval, чтоб потом остановить таймер

    const numWord = (value, words) => {
        value = Math.abs(value) % 100; //избавляемся от отриц чисел
        const lastNum = value % 10;

        if (value > 10 & value < 20) return words[2]
        if (lastNum > 1 && value < 5) return words[1]
        if (lastNum === 1) return words[0]

        return words[2]
    }


    const updateTimer = () => {
        const date = new Date();
        const dateDeadLine = new Date('26 november 2026').getTime();
        const timeRemaining = (dateDeadLine - date) / 1000 //высчитаем количество секунд в миллисекундах


        const days = Math.floor(timeRemaining / 60 / 60 / 24);
        const hours = Math.floor((timeRemaining / 60 / 60) % 24);
        const minutes = Math.floor((timeRemaining / 60) % 60);
        const seconds = Math.floor(timeRemaining % 60);


        // const hours = date.getHours();
        // const minutes = date.getMinutes();
        // const seconds = date.getSeconds();
        const fDays = days < 10 ? '0' + days : days;
        const fHours = hours < 10 ? '0' + hours : hours;
        const fMinutes = minutes < 10 ? '0' + minutes : minutes;
        const fSeconds = seconds < 10 ? '0' + seconds : seconds

        daysBlock.textContent = fDays;
        hourBlock.textContent = fHours;
        minutesBlock.textContent = fMinutes;
        secondsBlock.textContent = fSeconds;

        //ПОРАБОТАЕМ НАД КОЛИЧЕСТВОМ СЕКУНД.
        // daysBlock.nextElementSibling.textContent= numWord(seconds, ['секунда', ['секунды'], ['секунд']]) сделать для дней, часов минут таймер
        // hourBlock.nextElementSibling.textContent= numWord(seconds, ['секунда', ['секунды'], ['секунд']])
        // minutesBlock.nextElementSibling.textContent= numWord(seconds, ['секунда', ['секунды'], ['секунд']])
        secondsBlock.nextElementSibling.textContent = numWord(seconds, ['секунда', ['секунды'], ['секунд']])

        if (timeRemaining < 0) {
            clearInterval(interval);
            daysBlock.textContent = '00';
            hourBlock.textContent = '00';
            minutesBlock.textContent = '00';
            secondsBlock.textContent = '00';
        }
    }

    updateTimer()
    interval = setInterval(updateTimer, 500)//в метод setInteraval передаем нашу функцию и время обновления в мс

    // console.dir(date); посмотрели прототип date, применили метод getHourse,Min,Sec

    // const date = new Date().getTime();
    // const dateDeadLine = new Date('20 november 2025').getTime();

    // console.log(date);
    // console.log(dateDeadLine);
    // console.log(dateDeadLine - date);//Выведем количество миллисекунд до дедлайна


}

timer()