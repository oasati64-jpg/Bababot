const TelegramBot = require('node-telegram-bot-api');

// BOT TOKEN
const token = '8760379530:AAF04b5OihorGQFKZ2-9JvOj2LHtR2vReL8';

// ADMIN ID
const adminId = 8702999092;

// CREATE BOT
const bot = new TelegramBot(token, {
  polling: true
});

// IMAGE PATHS
const banner = '/storage/emulated/0/Download/banner.jpg';
const qr = '/storage/emulated/0/Download/qr.jpg';

// START MENU

bot.onText(/\/start/, (msg) => {

  bot.sendPhoto(
    msg.chat.id,
    banner,
    {
      caption:
`🔥 REDEEM X STORE 🔥

💎 Premium Digital Redeem Store
⚡ Instant Delivery
💳 QR Payment Supported

━━━━━━━━━━━━━━━

✅ Amazon Gift Cards
✅ Flipkart Gift Cards
✅ Google Play Redeem

━━━━━━━━━━━━━━━

👇 Choose Category`,
      reply_markup: {
        inline_keyboard: [

          [
            {
              text: '🛒 AMAZON STORE',
              callback_data: 'amazon'
            }
          ],

          [
            {
              text: '🛍 FLIPKART STORE',
              callback_data: 'flipkart'
            }
          ],

          [
            {
              text: '🎮 PLAY STORE',
              callback_data: 'playstore'
            }
          ],

          [
            {
              text: '⭐ VIP OFFERS',
              callback_data: 'offers'
            }
          ]

        ]
      }
    }
  );

});

// BUTTON SYSTEM

bot.on('callback_query', (query) => {

  // AMAZON MENU

  if(query.data === 'amazon') {

    bot.sendMessage(
      query.message.chat.id,
`🛒 AMAZON REDEEM STORE

━━━━━━━━━━━━━━━

💳 Choose Amount Below

━━━━━━━━━━━━━━━`,
      {
        reply_markup: {
          inline_keyboard: [

            [
              {
                text: '₹100',
                callback_data: 'amazon100'
              },

              {
                text: '₹500',
                callback_data: 'amazon500'
              }
            ],

            [
              {
                text: '₹1000',
                callback_data: 'amazon1000'
              }
            ],

            [
              {
                text: '⬅ BACK',
                callback_data: 'backmenu'
              }
            ]

          ]
        }
      }
    );

  }

  // AMAZON 100

  if(query.data === 'amazon100') {

    bot.sendPhoto(
      query.message.chat.id,
      qr,
      {
        caption:
`💳 AMAZON ₹100 REDEEM

✅ Scan QR To Pay
✅ Pay ₹100
✅ Upload Screenshot After Payment`
      }
    );

  }

  // AMAZON 500

  if(query.data === 'amazon500') {

    bot.sendPhoto(
      query.message.chat.id,
      qr,
      {
        caption:
`💳 AMAZON ₹500 REDEEM

✅ Scan QR To Pay
✅ Pay ₹500
✅ Upload Screenshot After Payment`
      }
    );

  }

  // AMAZON 1000

  if(query.data === 'amazon1000') {

    bot.sendPhoto(
      query.message.chat.id,
      qr,
      {
        caption:
`💳 AMAZON ₹1000 REDEEM

✅ Scan QR To Pay
✅ Pay ₹1000
✅ Upload Screenshot After Payment`
      }
    );

  }

  // FLIPKART MENU

if(query.data === 'flipkart') {

  bot.sendMessage(
    query.message.chat.id,
`🛍 FLIPKART REDEEM STORE

━━━━━━━━━━━━━━━

💳 Choose Amount Below

━━━━━━━━━━━━━━━`,
    {
      reply_markup: {
        inline_keyboard: [

          [
            {
              text: '₹100',
              callback_data: 'flipkart100'
            },

            {
              text: '₹500',
              callback_data: 'flipkart500'
            }
          ],

          [
            {
              text: '₹1000',
              callback_data: 'flipkart1000'
            }
          ],

          [
            {
              text: '⬅ BACK',
              callback_data: 'backmenu'
            }
          ]

        ]
      }
    }
  );

}

// FLIPKART ₹100

if(query.data === 'flipkart100') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 FLIPKART ₹100 REDEEM

✅ Scan QR To Pay
✅ Pay ₹100
✅ Upload Screenshot After Payment`
    }
  );

}

// FLIPKART ₹500

if(query.data === 'flipkart500') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 FLIPKART ₹500 REDEEM

✅ Scan QR To Pay
✅ Pay ₹500
✅ Upload Screenshot After Payment`
    }
  );

}

// FLIPKART ₹1000

if(query.data === 'flipkart1000') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 FLIPKART ₹1000 REDEEM

✅ Scan QR To Pay
✅ Pay ₹1000
✅ Upload Screenshot After Payment`
    }
  );

}

  // PLAY STORE MENU

if(query.data === 'playstore') {

  bot.sendMessage(
    query.message.chat.id,
`🎮 PLAY STORE REDEEM

━━━━━━━━━━━━━━━

💳 Choose Amount Below

━━━━━━━━━━━━━━━`,
    {
      reply_markup: {
        inline_keyboard: [

          [
            {
              text: '₹50',
              callback_data: 'play50'
            },

            {
              text: '₹100',
              callback_data: 'play100'
            }
          ],

          [
            {
              text: '₹500',
              callback_data: 'play500'
            }
          ],

          [
            {
              text: '⬅ BACK',
              callback_data: 'backmenu'
            }
          ]

        ]
      }
    }
  );

}

// PLAY ₹50

if(query.data === 'play50') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 PLAY STORE ₹50 REDEEM

✅ Scan QR To Pay
✅ Pay ₹50
✅ Upload Screenshot After Payment`
    }
  );

}

// PLAY ₹100

if(query.data === 'play100') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 PLAY STORE ₹100 REDEEM

✅ Scan QR To Pay
✅ Pay ₹100
✅ Upload Screenshot After Payment`
    }
  );

}

// PLAY ₹500

if(query.data === 'play500') {

  bot.sendPhoto(
    query.message.chat.id,
    qr,
    {
      caption:
`💳 PLAY STORE ₹500 REDEEM

✅ Scan QR To Pay
✅ Pay ₹500
✅ Upload Screenshot After Payment`
    }
  );

}

  // VIP OFFERS

  if(query.data === 'offers') {

    bot.sendMessage(
      query.message.chat.id,
`⭐ VIP OFFERS

🔥 Buy More Save More
🎁 Bonus Rewards Available`
    );

  }

  // BACK MENU

  if(query.data === 'backmenu') {

    bot.sendPhoto(
      query.message.chat.id,
      banner,
      {
        caption:
`🔥 REDEEM X STORE 🔥

👇 Choose Category`,
        reply_markup: {
          inline_keyboard: [

            [
              {
                text: '🛒 AMAZON STORE',
                callback_data: 'amazon'
              }
            ],

            [
              {
                text: '🛍 FLIPKART STORE',
                callback_data: 'flipkart'
              }
            ],

            [
              {
                text: '🎮 PLAY STORE',
                callback_data: 'playstore'
              }
            ],

            [
              {
                text: '⭐ VIP OFFERS',
                callback_data: 'offers'
              }
            ]

          ]
        }
      }
    );

  }

});

// SCREENSHOT FORWARD SYSTEM

bot.on('photo', (msg) => {

  const photo = msg.photo[msg.photo.length - 1].file_id;

  // SEND TO ADMIN

  bot.sendPhoto(
    adminId,
    photo,
    {
      caption:
`🔥 NEW PAYMENT SCREENSHOT

👤 USER: ${msg.from.first_name}
🆔 USER ID: ${msg.from.id}`
    }
  );

  // USER CONFIRMATION

  bot.sendMessage(
    msg.chat.id,
`✅ PAYMENT SCREENSHOT SENT TO ADMIN

⚡ Please wait for verification`
  );

});
