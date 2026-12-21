// ЗАДАНИЕ 4. Подписка на рассылку // 

// Находим форму подписки и поле электронной почты.
const subscriptionForm = document.querySelector('#subscription-form');
const emailInput = document.querySelector('#subscription-email');

// Событие submit срабатывает при отправке формы, в том числе по Enter.
subscriptionForm.addEventListener('submit', (event) => {
  // Не даём странице перезагрузиться после отправки формы.
  event.preventDefault();

  // Атрибуты type="email" и required проверяют поле средствами HTML.
  // Дополнительно проверяем валидность всей формы.
  if (!subscriptionForm.checkValidity()) {
    subscriptionForm.reportValidity();
    return;
  }

  // Создаём объект с введённым адресом электронной почты.
  const subscription = {
    email: emailInput.value,
  };

  console.log(subscription);

  // Очищаем форму после успешной подписки.
  subscriptionForm.reset();
});


// ЗАДАНИЕ 5. Открытие и закрытие модального окна


const openModalButton = document.querySelector('#open-modal');
const closeModalButton = document.querySelector('#close-modal');
const modal = document.querySelector('#registration-modal');
const overlay = document.querySelector('#overlay');
const productsContent = document.querySelector('.products__content');
const pageFooter = document.querySelector('.footer');

// ЗАДАНИЕ 6. Получаем форму и поля регистрации.
const registrationForm = document.querySelector('#registration-form');
const firstNameInput = document.querySelector('#first-name');
const lastNameInput = document.querySelector('#last-name');
const birthDateInput = document.querySelector('#birth-date');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const repeatPasswordInput = document.querySelector('#repeat-password');

// Внешняя переменная: будет содержать объект последнего пользователя.
let user;

// Функция открытия модального окна.
function openModal() {
  // Добавляем классы, которые показывают окно и затемнение.
  modal.classList.add('modal-showed');
  overlay.classList.add('overlay--showed');

  // Блокируем взаимодействие с фоном и прокрутку страницы.
  productsContent.inert = true;
  pageFooter.inert = true;
  document.body.classList.add('body--modal-open');

  // Переводим фокус на первое поле формы.
  firstNameInput.focus();
}

// Функция закрытия модального окна.
function closeModal() {
  // Удаляем классы, которые показывают окно и затемнение.
  modal.classList.remove('modal-showed');
  overlay.classList.remove('overlay--showed');

  // Возвращаем возможность взаимодействовать со страницей.
  productsContent.inert = false;
  pageFooter.inert = false;
  document.body.classList.remove('body--modal-open');

  openModalButton.focus();
}

// Открываем модалку по кнопке «Регистрация».
openModalButton.addEventListener('click', openModal);

// Закрываем модалку по крестику и клику на затемнённый фон.
closeModalButton.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

// Дополнительно: закрываем модалку по клавише Escape.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('modal-showed')) {
    closeModal();
  }
});


// ЗАДАНИЕ  6. Логика формы регистрации 

registrationForm.addEventListener('submit', (event) => {
  // Отменяем стандартную отправку формы с перезагрузкой страницы.
  event.preventDefault();

  // Получаем значения всех полей.
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const birthDate = birthDateInput.value;
  const login = loginInput.value.trim();
  const password = passwordInput.value;
  const repeatPassword = repeatPasswordInput.value;

  // Проверяем форму согласно атрибутам required, minlength и type.
  if (!registrationForm.checkValidity()) {
    alert('Регистрация отклонена. Проверьте заполнение всех полей.');
    registrationForm.reportValidity();
    return;
  }

  // Дополнительная проверка: не допускаем имена и логин из пробелов.
  if (firstName.length < 2 || lastName.length < 2 || login.length < 3) {
    alert('Регистрация отклонена. Проверьте имя, фамилию и логин.');
    return;
  }

  // Дата рождения не может быть позже сегодняшнего дня.
  if (new Date(birthDate + 'T00:00:00') > new Date()) {
    alert('Регистрация отклонена. Проверьте дату рождения.');
    return;
  }

  // Проверяем, совпадают ли оба пароля.
  if (password !== repeatPassword) {
    alert('Регистрация отклонена. Пароли не совпадают.');
    return;
  }

  // Создаём объект и присваиваем его внешней переменной user.
 
  user = {
    firstName: firstName,
    lastName: lastName,
    birthDate: birthDate,
    login: login,
    password: password,
    repeatPassword: repeatPassword,
    createdOn: new Date(),
  };

  console.log(user);

  // Очищаем форму и закрываем окно после успешной регистрации.
  registrationForm.reset();
  closeModal();
});
