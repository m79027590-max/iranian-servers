const servers = [
{
name: "PersiaCraft",
game: "Minecraft",
ip: "play.persi acraft.ir",
mode: "Survival",
players: 428
},
{
name: "Tehran Roleplay",
game: "GTA V",
ip: "connect.tehran-rp.ir",
mode: "Roleplay",
players: 312
},
{
name: "NightWolf PvP",
game: "Minecraft",
ip: "play.nightwolf.net",
mode: "PvP",
players: 286
},
{
name: "Dust2 Iran",
game: "Counter-Strike",
ip: "cs.dust2iran.ir",
mode: "Competitive",
players: 96
},
{
name: "Caspian Rust",
game: "Rust",
ip: "rust.caspian.gg",
mode: "Survival",
players: 74
},
{
name: "PixelLand",
game: "Minecraft",
ip: "mc.pixelland.ir",
mode: "SkyBlock",
players: 192
}
];

let currentGame = "all";

function renderServers() {
const searchInput = document.getElementById("search");
const serverList = document.getElementById("serverList");

if (!searchInput || !serverList) {
    console.error("Server list elements not found.");
    return;
}

const search = searchInput.value.trim().toLowerCase();

const filtered = servers.filter(server => {
    const matchesSearch =
        server.name.toLowerCase().includes(search) ||
        server.game.toLowerCase().includes(search) ||
        server.mode.toLowerCase().includes(search) ||
        server.ip.toLowerCase().includes(search);

    const matchesGame =
        currentGame === "all" ||
        server.game === currentGame;

    return matchesSearch && matchesGame;
});

serverList.replaceChildren();

if (filtered.length === 0) {
    const message = document.createElement("p");
    message.className = "notice";
    message.textContent = "هیچ سروری با این مشخصات پیدا نشد.";
    serverList.appendChild(message);
    return;
}

filtered.forEach(server => {
    const card = document.createElement("div");
    card.className = "server";

    const title = document.createElement("h3");
    title.textContent = server.name;

    const game = document.createElement("p");
    game.textContent = `🎮 ${server.game}`;

    const ip = document.createElement("p");
    ip.textContent = `🌐 ${server.ip}`;

    const mode = document.createElement("p");
    mode.textContent = `⚔️ ${server.mode}`;

    const players = document.createElement("p");
    players.textContent = `🟢 ${server.players} بازیکن`;

    const button = document.createElement("button");
    button.textContent = "مشاهده سرور";
    button.addEventListener("click", () => {
        showServer(server.name);
    });

    card.append(title, game, ip, mode, players, button);
    serverList.appendChild(card);
});

}

function filterGame(game) {
currentGame = game;

const serversSection = document.getElementById("servers");

if (serversSection) {
    serversSection.scrollIntoView({
        behavior: "smooth"
    });
}

renderServers();

}

function showServer(name) {
alert("صفحه اختصاصی " + name + " به‌زودی فعال می‌شود.");
}

function changeLanguage() {
alert("نسخه انگلیسی در مرحله توسعه است.");
}

document.addEventListener("DOMContentLoaded", renderServers);
