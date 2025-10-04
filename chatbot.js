const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); 
const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});

client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); 


client.on('message', async msg => {

    if (msg.body.match(/(oi|Oi|Olá|olá|ola|Ola)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        const contact = await msg.getContact();
        const name = contact.pushname || 'amigo';
        await client.sendMessage(msg.from,
          `Olá! ${name.split(" ")[0]}, sou o assistente virtual da Academia Gold's Gym.\nComo posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n` +
          `1 - Planos e preços\n` +
          `2 - Serviços oferecidos\n` +
          `3 - Diferenciais da academia\n` +
          `4 - Localização\n` +
          `5 - Contato via WhatsApp\n` +
          `6 - Outros (perguntas gerais)`);
        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
    }

    if (msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Nossos planos começam a partir de R$99,90.\n` +
          `Você pode conhecer todos os detalhes e preços acessando nosso site: https://site.com/servicos.html\n\n` +
          `Oferecemos planos individuais, familiares e planos com benefícios adicionais.`);

    }

    if (msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Serviços que oferecemos:\n` +
          `- Musculação: Treine com equipamentos modernos e instrutores qualificados.\n` +
          `- Boxe: Aprenda técnicas de defesa pessoal e melhore seu condicionamento.\n` +
          `- Jump: Aulas dinâmicas para queima de calorias.\n` +
          `- Taekwondo: Arte marcial para força e equilíbrio.\n` +
          `- Pilates: Fortaleça a postura e reduza o estresse.\n` +
          `- Ritmos: Dance e divirta-se cuidando da saúde.`);

    }

    if (msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Nossos diferenciais:\n` +
          `- Instrutores qualificados\n` +
          `- Equipamentos modernos\n` +
          `- Aulas variadas para todos os níveis\n` +
          `- Ambiente acolhedor e motivador`);

    }

    if (msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Nossa localização:\n` +
          `Rua Flávio Marques Lisboa, 314 - Lj A - Barreiro, Belo Horizonte - MG, 30640-050\n\n` +
          `Veja no mapa aqui: https://goo.gl/maps/XXXXX (substitua pelo link real do Google Maps)`);

    }

    if (msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Para falar conosco pelo WhatsApp, clique no link:\n` +
          `https://wa.me/5599999999999?text=Ol%C3%A1,%20quero%20informa%C3%A7%C3%B5es%20sobre%20a%20academia!`);

    }

    if (msg.body === '6' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await chat.sendStateTyping();
        await delay(3000);
        await client.sendMessage(msg.from,
          `Se tiver outras dúvidas ou precisar de mais informações, fale conosco por aqui mesmo ou visite nosso site: https://site.com`);

    }

});