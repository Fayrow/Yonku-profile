let ipData = null;

async function getIpData() {

    if (ipData) return ipData;

    try {

        const response = await fetch("https://ipwho.is/");
        const json = await response.json();

        console.log(json);

        if (json.success) {
            ipData = json;
        } else {
            throw new Error(json.message);
        }

    } catch (err) {

        console.error(err);

        ipData = {
            ip: "Неизвестно",
            country: "Неизвестно",
            region: "Неизвестно",
            city: "Неизвестно",
            connection: {
                isp: "Неизвестно"
            },
            timezone: {
                id: "Неизвестно"
            },
            latitude: "-",
            longitude: "-"
        };

    }

    return ipData;

}

export async function sendWebhook(action) {

    const data = await getIpData();

    const now = new Date().toLocaleString("ru-RU");
    const device = navigator.userAgent;

    try {

        await fetch("https://discord.com/api/webhooks/1520395915389702225/O22MuTKgfwtvJFCdmCmOGDiFKdXninYyi5960CATqgDoxDBFgRTIJXTlgvfAnzQni29s", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                embeds: [{

                    title: "🟢 Yonku Security",

                    color: 0x57F287,

                    fields: [

                        {
                            name: "⚡ Действие",
                            value: action,
                            inline: false
                        },

                        {
                            name: "🌐 IP",
                            value: data.ip,
                            inline: true
                        },

                        {
                            name: "🌍 Страна",
                            value: data.country,
                            inline: true
                        },

                        {
                            name: "📍 Регион",
                            value: data.region,
                            inline: true
                        },

                        {
                            name: "🏙 Город",
                            value: data.city,
                            inline: true
                        },

                        {
                            name: "🌐 Провайдер",
                            value: data.connection?.isp || "Неизвестно",
                            inline: false
                        },

                        {
                            name: "🛰 Координаты",
                            value: `${data.latitude}, ${data.longitude}`,
                            inline: false
                        },

                        {
                            name: "🕒 Часовой пояс",
                            value: data.timezone?.id || "Неизвестно",
                            inline: true
                        },

                        {
                            name: "💻 Устройство",
                            value: device,
                            inline: false
                        },

                        {
                            name: "📅 Время",
                            value: now,
                            inline: false
                        }

                    ],

                    footer: {
                        text: "Yonku Security"
                    },

                    timestamp: new Date().toISOString()

                }]

            })
        });

    } catch (err) {

        console.log("Webhook не отправлен:", err);

    }

}