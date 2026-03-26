// Скопируйте этот код в Google Apps Script
// (Расширения → Apps Script в вашем Google Sheets)

function doPost(e) {
  try {
    // Логирование для отладки - можно посмотреть в Executions (Выполнения)
    Logger.log('Получен запрос');
    Logger.log('postData: ' + JSON.stringify(e.postData));

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Лист1'); // или своё имя листа

    if (!sheet) {
      throw new Error('Лист "Лист1" не найден. Проверьте название листа.');
    }

    const data = JSON.parse(e.postData.contents);
    Logger.log('Данные: ' + JSON.stringify(data));

    // Форматирование роли для читаемости
    const roleNames = {
      'analyst': 'Аналитик',
      'backend': 'Backend разработчик',
      'ai': 'AI инженер'
    };

    const row = [
      new Date(),
      data.name || '',
      data.contactType || '',
      data.contact || '',
      roleNames[data.role] || data.role || '',
      data.description || ''
    ];

    Logger.log('Добавляем строку: ' + JSON.stringify(row));
    sheet.appendRow(row);
    Logger.log('Строка успешно добавлена');

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('ОШИБКА: ' + error.toString());

    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Ответ на GET запросы (для тестирования)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'OK',
      message: 'Google Script работает. Используйте POST запрос для отправки данных.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
