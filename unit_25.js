// ВНИМАНИЕ!!! Не пишите apikey в тасках напрямую. Применяйте константу APIKEY (задать ее значение можно в файле config.js).

// Task 1
// При нажатии кнопки .b-1, срабатывает функция f1. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/random-string
// method: GET
// Ответ сервера (строку случайных символов) - выводит в .out-1

// не забывайте для авторизации отправлять apikey с указанным ключом.

let URL1 = URL + "/api/25/random/random-string";

async function f1() {
    let response = await fetch(URL1, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-1').innerHTML = data['random-string'];
}

document.querySelector('.b-1').addEventListener('click', f1);


// Task 2
// При нажатии кнопки .b-2, срабатывает функция f2. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/random-string
// method: GET
// в качестве query параметра задайте length равный числу из input .i-2
// Ответ сервера (строку случайных символов длиной length) - выводите в .out-2

// не забывайте для авторизации отправлять apikey с указанным ключом. 

async function f2() {
    let i2 = document.querySelector('.i-2').value;
    let URL2 = URL1 + "?length=" + i2
    let response = await fetch(URL2, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-2').innerHTML = data["random-string"];
}

document.querySelector('.b-2').onclick = f2;


// Task 3
// При нажатии кнопки .b-3 срабатывает функция f3. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/sr/read
// method: POST
// если запрос отправлен верно, то будет получен массив с описаниями рас игры "Космические рейнджеры"
// выведите в .out-3 названия рас (race) через пробел.

// не забывайте для авторизации отправлять apikey с указанным ключом.

let URL3 = URL + "/api/25/sr/read"

async function f3() {
    let response = await fetch(URL3, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    let races = data.result.map(item => item.race).join(' ');
    document.querySelector('.out-3').innerHTML = races;
}

document.querySelector('.b-3').onclick = f3;


// Task 4. 
// При нажатии кнопки .b-4 срабатывает функция f4. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/random-number
// method: GET
// укажите параметры запроса min = переменной min, max равное переменной max
// если запрос отправлен верно, то будет получен массив c случайным числом от min до max
// выведите в .out-4 полученное число.

// не забывайте для авторизации отправлять apikey с указанным ключом.

let min = 1000;
let max = 1150;

async function f4() {
    let URL4 = URL + "/api/25/random/random-number" + "?min=" + min + "&max=" + max;
    let response = await fetch(URL4, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-4').innerHTML = data['random-number'];
}

document.querySelector('.b-4').onclick = f4;

// Task 5. 
// При нажатии кнопки .b-5 срабатывает функция f5. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/random-number
// method: POST
// укажите параметры в body POST запроса min = переменной min, max равное переменной max, формат - form-data.
// если запрос отправлен верно, то будет получен массив c случайным числом от min до max
// выведите в .out-5 полученное число.

let URL5 = URL + "/api/25/random/random-number";
let formData = new FormData();
formData.append('min', min);
formData.append('max', max);

async function f5() {
    let response = await fetch(URL5, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        },
        body: formData
    })
    let data = await response.json();
    document.querySelector('.out-5').innerHTML = data['random-number'];
}

document.querySelector('.b-5').onclick = f5;


// Task 6.
// При нажатии кнопки .b-6 срабатывает функция f6. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/circle
// method: POST
// без аргументов
// поскольку такого адреса в API не предусмотрено, то сервер должен вернуть ошибку 404
// выведите статус ответа сервера в .out-6-status
// выведите сообщение ответа сервера в out-6-response

let URL6 = URL + "/api/25/random/circle";

async function f6() {
    let response = await fetch(URL6, {
        method: "POST"
    })
    let text = await response.text();
    document.querySelector('.out-6-status').innerHTML = response.status;
    document.querySelector('.out-6-response').textContent = text;
}

document.querySelector('.b-6').onclick = f6;

// Task 7.
// При нажатии кнопки .b-7 срабатывает функция f7. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/sr/read
// method: GET
// укажите параметр запроса race = переменной requestRace
// если запрос отправлен верно, то будет получен массив c описанием расы гаальцев из игры "Космические рейнджеры"
// выведите в .out-7 изображение image расы. Для этого создайте image и присвойте src ссылку на изображение.
// В начале функции делайте очистку .out-7

// не забывайте для авторизации отправлять apikey с указанным ключом.

let requestRace = 'gaal';
let URL7 = URL + '/api/25/sr/read' + '?race=' + requestRace;

async function f7() {
    let out7 = document.querySelector('.out-7');
    out7.innerHTML = '';
    let response = await fetch(URL7, {
        method: "GET",
        headers: {
            "apikey": APIKEY,
        }
    })
    let data = await response.json();
    console.log(data)
    let img = document.createElement('img');
    img.src = URL + data.result.image;
    out7.appendChild(img);
}

document.querySelector('.b-7').onclick = f7;

// Task 8.
// При нажатии кнопки .b-8 срабатывает функция f8. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/employee/read
// method: POST
// без параметров
// если запрос отправлен верно, то будет получен массив сотрудников компании. 
// выведите в .out-8 число сотрудников компании itemCount.

let URL8 = URL + "/api/25/employee/read";

async function f8() {
    let response = await fetch(URL8, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-8').innerHTML = data['itemCount'];
}

document.querySelector('.b-8').onclick = f8;

// Task 9
// При нажатии кнопки .b-9 срабатывает функция f9. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/employee/read/5
// method: POST
// где 5 - число считываемое из input .i-9. Понятно, что число может быть введено в input - любое.
// если запрос отправлен верно, то будет получен массив с описанием сотрудника компании с id = 5
// выведите обозначение (designation) сотрудника в .out-9


async function f9() {
    let i9 = document.querySelector('.i-9').value;
    let URL9 = URL + "/api/25/employee/read/" + i9;
    let response = await fetch(URL9, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        },
    })
    let data = await response.json();
    document.querySelector('.out-9').innerHTML = data.result.designation;
}

document.querySelector('.b-9').onclick = f9;

// Task 10
// При нажатии кнопки .b-10 срабатывает функция f10. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/employee/read/7
// method: GET
// если запрос отправлен верно, то будет получен массив данных сотрудника с id = 7
// число 7 получайте с input .i-10
// выведите в .out-10 возраст сотрудника, данные которого вы получили.

// не забывайте для авторизации отправлять apikey с указанным ключом.

async function f10() {
    let i10 = document.querySelector('.i-10').value;
    let URL10 = URL + '/api/25/employee/read/' + i10;
    let response = await fetch(URL10, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    console.log(data)
    document.querySelector('.out-10').innerHTML = data.result.age;
}

document.querySelector('.b-10').onclick = f10;

// Task 11
// При нажатии кнопки .b-11 срабатывает функция f11. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/generate-password
// method: POST
// укажите в body POST запроса аргумент length равный числу из input .i-11 (form-data) 
// если запрос отправлен верно, то будет возвращен пароль длиной равный указанной длине.
// выведите в .out-11 полученный пароль.


// не забывайте для авторизации отправлять apikey с указанным ключом.

async function f11() {
    let i11 = document.querySelector('.i-11').value;
    let formData = new FormData();
    formData.append('length', i11)
    let URL11 = URL + "/api/25/random/generate-password"
    let response = await fetch(URL11, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        },
        body: formData
    })
    let data = await response.json();
    console.log(data)
    document.querySelector('.out-11').innerHTML = data.password;
}

document.querySelector('.b-11').onclick = f11;

// Task 12
// При нажатии кнопки .b-12 срабатывает функция f12. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/generate-password
// method: POST
// укажите в body POST запроса аргумент length равный числу из input .i-12 (form-data) 
// укажите в boyd POST запроса аргумент symbols равный 0 или 1, данные берем из состояния checkbox .ch-12
// если запрос отправлен верно, то будет возвращен пароль длиной равный указанной длине и если указан symbols равный 1 то в пароле будут спецсимволы
// выведите в .out-12 полученный пароль.


// не забывайте для авторизации отправлять apikey с указанным ключом.


async function f12() {
    let i12 = document.querySelector('.i-12').value;
    let formData = new FormData();
    formData.append('length', i12);
    let ch12 = document.querySelector('.ch-12')
    let symbols = 0
    if (ch12.checked) {
        symbols = 1;
    }
    else {
        symbols = 0;
    }
    formData.append('symbols', symbols)
    let URL12 = URL + '/api/25/random/generate-password';
    let response = await fetch(URL12, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        },
        body: formData
    })
    let data = await response.json();
    console.log(data)
    document.querySelector('.out-12').innerHTML = data.password;
}

document.querySelector('.b-12').onclick = f12;

// Task 13
// При нажатии кнопки .b-13 срабатывает функция f13. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/random/generate-password
// method: POST
// укажите в body POST запроса аргумент length равный числу из input .i-13 (form-data) 
// укажите в body POST запроса аргумент symbols равный 0 или 1, данные берем из состояния checkbox .ch-131
// укажите в body POST запроса аргумент uppercase равный 0 или 1, данные берем из состояния checkbox .ch-132
// если запрос отправлен верно, то будет возвращен пароль длиной равный указанной длине и если указан symbols равный 1 то в пароле будут спецсимволы, и аналогично если uppercase равен 1 то будут символы в разных регистрах.
// выведите в .out-13 полученный пароль.


// не забывайте для авторизации отправлять apikey с указанным ключом.

async function f13() {
    let i13 = document.querySelector('.i-13').value;
    let ch131 = document.querySelector('.ch-131');
    let symbols = 0
    if (ch131.checked) {
        symbols = 1;
    }
    else {
        symbols = 0
    }
    let ch132 = document.querySelector('.ch-132');
    let uppercase = 0;
    if (ch132.checked) {
        uppercase = 1;
    }
    else {
        uppercase = 0;
    }
    let formData = new FormData();
    formData.append('length', i13);
    formData.append('symbols', symbols);
    formData.append('uppercase', uppercase)
    let URL12 = URL + '/api/25/random/generate-password';
    let response = await fetch(URL12, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        },
        body: formData
    })
    let data = await response.json();
    document.querySelector('.out-13').innerHTML = data.password;
}

document.querySelector('.b-13').onclick = f13;


// Task 14
// При нажатии кнопки .b-14 срабатывает функция f14. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/sr/read/human
// method: GET
// human - аргумент (название расы), который получается из s-14.
// если все сделано верно, то получите массив с описанием расы из игры КР.
// выведите в .out-14 описание description расы (вывод через innerHTML)

async function f14() {
    let s14 = document.querySelector('.s-14').value
    let URL14 = URL + "/api/25/sr/read/" + s14;
    let response = await fetch(URL14, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-14').innerHTML = data.result.description;
}

document.querySelector('.b-14').onclick = f14;


// Task 15
// При нажатии кнопки .b-15 срабатывает функция f15. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/sr/read
// method: POST
// 
// если все сделано верно, то получите массив с описанием всех рас из игры КР.
// выведите в .out-15 изображения всех рас. 
// в начале функции очистите .out-15
// выведите изображения рас в .out-15

async function f15() {
    let out15 = document.querySelector('.out-15');
    out15.innerHTML = '';
    let URL15 = URL + '/api/25/sr/read'
    let response = await fetch(URL15, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    out15.innerHTML = data.result.map(item => `<img src="https://api.itgid.info${item.image}" alt="">`).join(' ');
}


document.querySelector('.b-15').onclick = f15;

// Task 16
// При нажатии кнопки .b-16 срабатывает функция f16. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/gow/world
// method: GET
// 
// если все сделано верно, то получите массив с описанием всех миров игры GoW.
// выведите в .out-16 названия (title) миров через пробел. 

async function f16() {
    let URL16 = URL + '/api/25/gow/world'
    let response = await fetch(URL16, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    console.log(data)
    let worlds = data.worlds.map(item => item.title).join(' ');
    document.querySelector('.out-16').innerHTML = worlds;
}


document.querySelector('.b-16').onclick = f16;


// Task 17
// При нажатии кнопки .b-17 срабатывает функция f17. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/gow/world/niflheim
// method: GET
// где niflheim - название мира полученное из .s-17.
// если все сделано верно, то получите описание выбранного в select .s-17 
// выведите в .out-17 описание мира. 

async function f17() {
    let s17 = document.querySelector('.s-17').value;
    let URL17 = URL + "/api/25/gow/world/" + s17;
    let response = await fetch(URL17, {
        method: "GET",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    document.querySelector('.out-17').innerHTML = data.world.description;
}


document.querySelector('.b-17').onclick = f17;


// Task 18
// При нажатии кнопки .b-18 срабатывает функция f18. Функция отсылает запрос на api.itgid.info со следующими параметрами:
// url: /api/25/gow/rune
// method: POST
// если все сделано верно, то получите массив с названиями миров и рунами
// выведите в .out-18 руны как изображения, а в качестве атрибута alt установите название мира. 
// выполните очистку .out-18 в начале функции

async function f18() {
    let out18 = document.querySelector('.out-18');
    out18.innerHTML = '';
    let URL18 = URL + "/api/25/gow/rune";
    let response = await fetch(URL18, {
        method: "POST",
        headers: {
            "apikey": APIKEY
        }
    })
    let data = await response.json();
    let html = '';
    for (let world in data.rune) {
        let image = data.rune[world];
        html += `<img src="https://api.itgid.info${image}" alt="${world}">`;
    }
    out18.innerHTML = html;
}


document.querySelector('.b-18').onclick = f18;
