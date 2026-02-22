// Эта надпись появится при запуске сервера, если файл лежит в правильном месте
console.log('✅ Файл lifecycles.ts успешно загружен системой Strapi!');

export default {
  afterCreate(event) {
    const { result } = event;

    strapi.plugin('email').service('email').send({
      to: process.env.SMTP_USERNAME,
      from: process.env.SMTP_USERNAME,
      subject: `Новое сообщение с сайта от: ${result.name}`,
      text: `Имя: ${result.name}\nEmail: ${result.email}\n\nТекст сообщения:\n${result.message}`,
      html: `
        <h3>Новое сообщение с сайта</h3>
        <p><strong>Имя:</strong> ${result.name}</p>
        <p><strong>Email:</strong> ${result.email}</p>
        <hr />
        <p style="white-space: pre-wrap;">${result.message}</p>
      `,
    })
    .then(() => {
      console.log(`[Email Success] Уведомление о сообщении от ${result.name} отправлено.`);
    })
    .catch((err) => {
      console.error(`[Email Error] Ошибка при отправке уведомления:`, err.message);
    });
  },
};