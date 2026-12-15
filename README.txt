Push-сервер для BobrMessenger на Netlify (бесплатно)

Папка netlify = готовый сайт-проект: package.json + netlify/functions/push.mjs.
Положи рядом с index.html и sw.js, то есть структура сайта такая:

  index.html
  sw.js
  icon-192.png и остальные иконки
  package.json
  netlify/functions/push.mjs

Способ А (надёжный): GitHub
1. Создай репозиторий на github.com и загрузи в него все эти файлы (кнопка Add file -> Upload files).
2. На app.netlify.com: Add new site -> Import from Git -> выбери репозиторий -> Deploy.
   Netlify сам поставит @netlify/blobs и включит функцию.

Способ Б: перетаскивание папки (Netlify Drop) может не поставить зависимость @netlify/blobs.
Если в адресе /push/key вместо ключа ошибка, используй способ А.

Проверка: открой https://ТВОЙСАЙТ.netlify.app/push/key , должен показаться {"key":"..."}.
(Желательно) Site configuration -> Environment variables: VAPID_SUBJECT = mailto:твоя@почта.

В мессенджере: Настройки -> Уведомления и звук -> Push при закрытом браузере ->
адрес https://ТВОЙСАЙТ.netlify.app/push -> Включить.
