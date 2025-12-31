require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');
const fs = require('fs');

// Load wishes from JSON file
const wishes = JSON.parse(fs.readFileSync('./wishes.json', 'utf-8'));

// Initialize bot
const bot = new Telegraf(process.env.BOT_TOKEN);

// Store user data (request counts and sent wishes)
// In production, consider using a database
const userData = new Map();

// Response variants for each request count (5 variants each)

// 1st request responses
const firstRequestResponses = [
"🃏 Посмотрим, что тебе нагадал рынок... Надеюсь, это не поход за ликвидностью. Держи:\n\n{wish}",
  "💰 Первая доза профита — бесплатно. Только не привыкай, в инвестициях халява долго не длится:\n\n{wish}",
  "🎲 Твой первый лотерейный билет на 2026-й! Главное — не закладывай под него квартиру:\n\n{wish}",
  "📈 Инсайд прямиком из будущего! Используй с умом, а не как обычно:\n\n{wish}",
  "🎁 Ладно, пока ты еще не успел всё слить, лови праздничный подгон:\n\n{wish}"
];

// 2nd request responses
const secondRequestResponses = [
"Ого, уже второе? Твой аппетит к халяве растет быстрее, чем инфляция! Ладно, держи ещё одно:\n\n{wish}",
  "Один прогноз тебя не устроил? Решил диверсифицировать пожелания? Ну, лови второе, инвестор:\n\n{wish}",
  "Второе пожелание за минуту? Ты и в стакан заявок так же жадно залетаешь? Держи, ненасытный:\n\n{wish}",
  "Двойная порция удачи? Смотри, чтобы плечо не придавило. Ладно, вот тебе еще одно предсказание:\n\n{wish}",
  "Мало одного? Решил выжать из этого бота всю ликвидность? Окей, лови вторую дозу профита:\n\n{wish}"
];

// 3rd request responses
const thirdRequestResponses = [
"Три? Это уже похоже на серийный трейдинг. Надеюсь, ты не собираешься строить на этом торговую стратегию? Ладно, лови:\n\n{wish}",
  "Третье пожелание... Ты в курсе, что в инвестициях за чрезмерную активность часто наказывают? Но сегодня праздник, держи:\n\n{wish}",
  "Ого, три подряд! Ты и на бирже так же часто кнопку 'BUY' жмешь, когда график летит вниз? Ну, смотри мне, вот третье:\n\n{wish}",
  "Ты решил выкачать из меня все предсказания до открытия торгов? Какая экспансия! Держи третье, жадина:\n\n{wish}",
  "Три — это уже толпа. Или очередь за ликвидностью. Ладно, держи свое третье пророчество, только не лопни:\n\n{wish}"
];

// 4th request responses
const fourthRequestResponses = [
  "Четыре?! Ты решил собрать полный портфель пожеланий? Индекс жадности — на максимуме! Держи:\n\n{wish}",
  "Четвертое... Начинаю подозревать, что ты коллекционируешь их как NFT. Окей, вот еще:\n\n{wish}",
  "Еще? Твой аппетит к риску впечатляет даже меня! Ну ладно, лови четвертое:\n\n{wish}",
  "Четвертая попытка поймать удачу за хвост? Смелая стратегия! Но держи:\n\n{wish}",
  "Четыре за раз... Ты пытаешься скупить весь рынок пожеланий? Вот, забирай:\n\n{wish}"
];

// 5th request responses
const fifthRequestResponses = [
  "Пять пожеланий! Это уже не жадность, это инвестиционная стратегия! Ладно, держи пятое:\n\n{wish}",
  "Пятое?! Ты строишь диверсифицированный портфель из моих предсказаний? Умно! Вот еще:\n\n{wish}",
  "О, пятое за день! Ты точно не путаешь меня с банкоматом? Ладно, лови:\n\n{wish}",
  "Пять — это уже серьезно. Надеюсь, ты хотя бы записываешь? Держи следующее:\n\n{wish}",
  "Пятое желание... FOMO по пожеланиям реальна! Окей, вот тебе еще одно:\n\n{wish}"
];

// 6th request responses
const sixthRequestResponses = [
  "Шесть! Ты собираешь их как дивидендные аристократы! Но ладно, вот шестое:\n\n{wish}",
  "Шестое пожелание... Это уже становится похоже на зависимость! Держи:\n\n{wish}",
  "Шесть за один день?! Ты точно не перепутал этот бот с биржей? Ну, лови:\n\n{wish}",
  "О, шестое! Максимальный размер позиции почти достигнут! Вот еще:\n\n{wish}",
  "Шесть подряд... Ты как алготрейдер — не останавливаешься! Держи шестое:\n\n{wish}"
];

// 7th request responses
const seventhRequestResponses = [
  "Семь?! Это уже не инвестиции, это gambling! Но раз праздник, лови:\n\n{wish}",
  "Седьмое пожелание... Ты точно не хочешь взять перерыв? Ладно, держи:\n\n{wish}",
  "Семь штук! Собираешь полный набор, как покемонов? Вот еще одно:\n\n{wish}",
  "Седьмая попытка! Риск-менеджмент покинул чат... Но окей, лови:\n\n{wish}",
  "Семь пожеланий... Надеюсь, хоть одно сбудется! Держи следующее:\n\n{wish}"
];

// 8th request responses
const eighthRequestResponses = [
  "Восемь! Ты пытаешься установить рекорд? Стоп-лосс уже близко! Держи:\n\n{wish}",
  "Восьмое?! Ну ты даешь! Это уже марафон пожеланий! Вот еще:\n\n{wish}",
  "Восемь за день... Даже на чёрной пятнице такой ажиотаж редко бывает! Лови:\n\n{wish}",
  "Восьмое пожелание! Ты скоро вычерпаешь всю ликвидность! Держи:\n\n{wish}",
  "Восемь?! Твоя жадность достойна учебника по поведенческим финансам! Окей:\n\n{wish}"
];

// 9th request responses
const ninthRequestResponses = [
  "Девять! Это предпоследнее предупреждение! Лимит на грани! Держи:\n\n{wish}",
  "Девятое?! Ты реально решил выжать из бота все соки! Ладно, вот:\n\n{wish}",
  "Девять пожеланий... Еще одно — и всё! Margin call близко! Лови:\n\n{wish}",
  "О боже, девятое! Ты как памп-группа — не знаешь меры! Последнее перед финалом:\n\n{wish}",
  "Девять штук! Стоп, это уже клиническое! Но держи, последнее перед катастрофой:\n\n{wish}"
];

// 10th request responses
const tenthRequestResponses = [
  "Десять?! Ты реально жадный! 🚨\n\nЭто последнее на сегодня:\n\n{wish}",
  "Хватит уже! Это действительно последнее:\n\n{wish}",
  "Ты серьезно? Десятое?! 😤\n\nВсё, больше не будет:\n\n{wish}",
  "Окей, это crossing the line! 🚧\n\nПоследнее желание:\n\n{wish}",
  "Жадность — не порок, но 10 раз — это уже диагноз! 💊\n\nФинальное:\n\n{wish}"
];

// 11th+ request responses (limit reached)
const limitReachedResponses = [
  "Всё! Лимит исчерпан! 🛑\n\nВместо того, чтобы охотиться за желаниями, иди лучше посмотри мои видео: {link} 📺",
  "Хватит! Твой дневной лимит удачи закончился! 🚫\n\nЛучше сходи на мой канал: {link}",
  "Стоп! Больше желаний не будет! ✋\n\nИди изучай инвестиции здесь: {link}",
  "Всё, приехали! На сегодня достаточно! 🛑\n\nА теперь марш смотреть полезный контент: {link} 📺",
  "Лимит! Финита ля комедия! 🎭\n\nВместо этого посмотри что-то полезное: {link}"
];

// Helper function to get or initialize user data
function getUserData(userId) {
  if (!userData.has(userId)) {
    userData.set(userId, {
      requestCount: 0,
      sentWishes: []
    });
  }
  return userData.get(userId);
}

// Helper function to get a random wish that hasn't been sent to this user
function getRandomWish(userId) {
  const user = getUserData(userId);
  
  // Reset if all wishes have been sent
  if (user.sentWishes.length >= wishes.length) {
    user.sentWishes = [];
  }
  
  // Get wishes that haven't been sent yet
  const availableWishes = wishes.filter((_, index) => !user.sentWishes.includes(index));
  
  // Pick a random one
  const randomIndex = Math.floor(Math.random() * availableWishes.length);
  const selectedWish = availableWishes[randomIndex];
  
  // Mark as sent
  const originalIndex = wishes.indexOf(selectedWish);
  user.sentWishes.push(originalIndex);
  
  return selectedWish;
}

// Helper function to get random response from array
function getRandomResponse(responseArray) {
  return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// Create keyboard markup
const getKeyboard = () => {
  return Markup.keyboard([
    ['✨ Получить пожелание!']
  ]).resize().persistent();
};

// Start command
bot.start((ctx) => {
  const firstName = ctx.from.first_name || 'Investor';
  ctx.reply(
    `🎉 Привет, ${firstName}! 👋\n\n` +
    `Зашел проверить, не ликвидировало ли твой праздничный настрой? 📉 Я — твой персональный оракул на 2026-й. Пока другие гадают на кофейной гуще, я раздаю профитные пожелания, которые (возможно) вырастут в цене быстрее, чем твои щиткоины.\n\n` +
    `Жми на кнопку, если не боишься узнать свою судьбу! 👇`,
    getKeyboard()
  );
});

// Help command
bot.help((ctx) => {
  ctx.reply(
    `🤖 Инструкция по эксплуатации (для тех, кто не читает графики):\n\n` +
    `Всё просто: жми на кнопку "✨ Получить пожелание!", и я выдам тебе порцию профита на 2026-й. 📈\n\n` +
    `⚠️ Внимание: в систему встроен «анти-хомяк». Если будешь жадничать и кликать слишком часто — сработает стоп-лосс на выдачу. У нас тут приличное заведение, а не благотворительный фонд для лудоманов! 😉`,
    getKeyboard()
  );
});

// Handle wish requests
bot.hears('✨ Получить пожелание!', (ctx) => {
  const userId = ctx.from.id;
  const user = getUserData(userId);
  
  user.requestCount++;
  
  let response = '';
  
  if (user.requestCount === 1) {
    // 1st request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(firstRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 2) {
    // 2nd request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(secondRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 3) {
    // 3rd request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(thirdRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 4) {
    // 4th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(fourthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 5) {
    // 5th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(fifthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 6) {
    // 6th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(sixthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 7) {
    // 7th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(seventhRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 8) {
    // 8th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(eighthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 9) {
    // 9th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(ninthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else if (user.requestCount === 10) {
    // 10th request: Random response from 5 variants
    const wish = getRandomWish(userId);
    const template = getRandomResponse(tenthRequestResponses);
    response = template.replace('{wish}', wish);
    
  } else {
    // 11th+ request: Random response from 5 variants (no wish)
    const channelLink = process.env.CHANNEL_LINK || 'https://t.me/your_channel';
    const template = getRandomResponse(limitReachedResponses);
    response = template.replace('{link}', channelLink);
  }
  
  ctx.reply(response, getKeyboard());
});

// Handle any other text
bot.on('text', (ctx) => {
  ctx.reply(
    `Что это за неликвид ты мне прислал?\n\n 📉 Я принимаю только нажатия на кнопку \n\n"✨ Получить пожелание!". \n\nОстальное — это просто рыночный шум. Давай по делу! 👇`,
    getKeyboard()
  );
});

// Error handling
bot.catch((err, ctx) => {
  console.error(`Error for ${ctx.updateType}:`, err);
  ctx.reply('⚠️ Торги приостановлены! > Произошел внезапный гэп в системе. Мой алгоритм предсказаний временно ушел на перекур из-за избыточной нагрузки. Не паникуй, не фиксируй убытки, просто попробуй позже! ☕');
});

// Start the bot
bot.launch()
  .then(() => {
    console.log('🤖 Bot is running...');
    console.log('Press Ctrl+C to stop');
  })
  .catch((err) => {
    console.error('Failed to start bot:', err);
    process.exit(1);
  });

// Enable graceful stop
process.once('SIGINT', () => {
  console.log('\n👋 Stopping bot...');
  bot.stop('SIGINT');
});

process.once('SIGTERM', () => {
  console.log('\n👋 Stopping bot...');
  bot.stop('SIGTERM');
});
