// --- DOM ЕЛЕМЕНТИ ---
const loader = document.getElementById('loader');
const resultDiv = document.getElementById('result');

// --- ЗАВДАННЯ 0: ФУНКЦІЇ ДЛЯ ЛОАДЕРА ТА ВІДОБРАЖЕННЯ РЕЗУЛЬТАТУ ---

/**
 * Відображає лоадер і очищує блок результату.
 */
function showLoader() {
    loader.style.display = 'block'; // Перед запуском Promise - відобразіть лоадер
    resultDiv.innerHTML = '';
    resultDiv.className = ''; 
}

/**
 * Сховує лоадер і відображає результат або помилку.
 * @param {string} message - Повідомлення для відображення.
 * @param {boolean} isSuccess - true, якщо успіх; false, якщо помилка.
 */
function hideLoaderAndDisplayResult(message, isSuccess) {
    loader.style.display = 'none'; // Після завершення Promise - сховайте лоадер
    resultDiv.innerHTML = message;
    resultDiv.className = isSuccess ? 'success' : 'error';
}

// ------------------------------------------------------------------
// --- ЗАВДАННЯ 1: PROMISE "HELLO, WORLD!" ---

/**
 * Створює Promise, який виконується через 2 секунди.
 * @returns {Promise<string>} Promise, що повертає "Hello, World!".
 */
function createHelloPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello, World! (Завдання 1)");
        }, 2000); // Виконується через 2 секунди
    });
}

/**
 * Запускає Завдання 1 з обробкою лоадера.
 */
function runTask1() {
    showLoader();
    
    createHelloPromise()
        .then(result => {
            // Успіх
            hideLoaderAndDisplayResult(`Успіх:\n${result}`, true);
        })
        .catch(error => {
            // Помилка (хоча в цьому завданні вона не очікується)
            hideLoaderAndDisplayResult(`Помилка:\n${error}`, false);
        });
}

// ------------------------------------------------------------------
// --- ЗАВДАННЯ 2: ПЕРЕВІРКА ЧИСЛА ---

/**
 * Створює функцію checkNumber(num), яка повертає Promise.
 * @param {number} num - Число для перевірки.
 * @returns {Promise<string>} Promise, що виконується, якщо num > 10, або відхиляється, якщо num <= 10.
 */
function checkNumber(num) {
    return new Promise((resolve, reject) => {
        if (num > 10) {
            resolve(`Число ${num} більше 10`); // Виконання (resolve)
        } else {
            reject(`Число ${num} менше або дорівнює 10`); // Відхилення (reject)
        }
    });
}

/**
 * Запускає Завдання 2 з обробкою лоадера.
 */
function runTask2() {
    const num = parseInt(document.getElementById('task2Input').value);
    
    if (isNaN(num)) {
        hideLoaderAndDisplayResult("Будь ласка, введіть коректне число.", false);
        return;
    }

    showLoader();

    checkNumber(num)
        .then(result => {
            // Обробка успіху
            hideLoaderAndDisplayResult(`Успіх (Завдання 2):\n${result}`, true);
        })
        .catch(error => {
            // Обробка помилки
            hideLoaderAndDisplayResult(`Помилка (Завдання 2):\n${error}`, false);
        });
}

// ------------------------------------------------------------------
// --- ЗАВДАННЯ 3: ВИПАДКОВЕ ЧИСЛО ТА ЧАС ---

/**
 * Створює функцію randomNumber(), яка повертає Promise, що виконується через
 * випадковий час (1 до 3 секунд) та повертає випадкове число (1 до 100).
 * @returns {Promise<{value: number, time: number}>} Promise.
 */
function randomNumberPromise() {
    const delay = Math.floor(Math.random() * 2000) + 1000; // 1000 до 3000 мс
    const randomValue = Math.floor(Math.random() * 100) + 1; // 1 до 100
    
    return new Promise((resolve) => {
        const startTime = Date.now(); // Фіксуємо початок виконання
        setTimeout(() => {
            const endTime = Date.now();
            const executionTime = endTime - startTime; 
            resolve({ value: randomValue, time: executionTime });
        }, delay);
    });
}

/**
 * Запускає Завдання 3 з обробкою лоадера.
 */
function runTask3() {
    showLoader();
    
    randomNumberPromise()
        .then(data => {
            // Використовуємо then, щоб вивести число та час
            const message = 
                `Успіх (Завдання 3):\n` +
                `Випадкове число: ${data.value}\n` +
                `Час роботи Promise: ${data.time} мс`;

            hideLoaderAndDisplayResult(message, true);
        })
        .catch(error => {
            // Обробка помилки (на всякий випадок)
            hideLoaderAndDisplayResult(`Помилка:\n${error}`, false);
        });
}