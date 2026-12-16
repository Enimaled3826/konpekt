document.addEventListener('DOMContentLoaded', function() {

    const textarea = document.getElementById('area'); 
    const btnDow = document.getElementById('dow'); 
    const btnOt = document.getElementById('ot'); 


    if (!textarea) {
        console.error("Ошибка: Поле ввода (id='area') не найдено в HTML!");
        return;
    }

    textarea.value = localStorage.getItem('myNotes') || '';
    
    textarea.addEventListener('input', function() {
        localStorage.setItem('myNotes', textarea.value);
    });


    // Кнопка 1: отвечающая за скачивание
// Кнопка 1: отвечающая за скачивание

if (btnDow) {
    btnDow.addEventListener('click', function() {
        const text = textarea.value;

        if (!text.trim()) {
            alert('Конспект пуст! Нечего скачивать.');
            return;
        }

        const date = new Date().toLocaleDateString('ru-RU').replace(/\./g, '-');

        let fileName = prompt('Введите название файла:', `konspekt_${date}`);

        if (fileName === null) {
            return;
        }

        fileName = fileName.trim();

        if (!fileName) {
            fileName = `konspekt_${date}`;
        }

        fileName = fileName.replace(/[\\/:*?"<>|]/g, '_');

        const blob = new Blob([text], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
}


    // Кнопка 2: Отвечающая за отправление

    if (btnOt) {
        btnOt.addEventListener('click', async function() {
            const text = textarea.value;
            
            if (!text.trim()) {
                alert('Конспект пуст! Нечего отправлять.');
                return;
            }

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Мой конспект',
                        text: text
                    });
                } catch (err) {
                    console.log('Отправка отменена', err);
                }
            } else {

                try {
                    await navigator.clipboard.writeText(text);
                    alert('Текст скопирован! Вставьте его в Telegram или другое приложение');
                } catch (err) {
                    alert('Не удалось скопировать текст. Выделите его вручную.');
                }
            }
        });
    }


});