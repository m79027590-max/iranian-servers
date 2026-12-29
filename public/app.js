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

    const search = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = servers.filter(server => {

        const matchesSearch =
            server.name.toLowerCase().includes(search) ||
            server.game.toLowerCase().includes(search);

        const matchesGame =
            currentGame === "all" ||
            server.game === currentGame;

        return matchesSearch && matchesGame;
    });

    document.getElementById("serverList").innerHTML =
        filtered.map(server => `
            <div class="server">
                <h3>${server.name}</h3>
                <p>🎮 ${server.game}</p>
                <p>🌐 ${server.ip}</p>
                <p>⚔️ ${server.mode}</p>
                <p>🟢 ${server.players} بازیکن</p>
                <button onclick="showServer('${server.name}')">
                    مشاهده سرور
                </button>
            </div>
        `).join("");

}

function filterGame(game) {
    currentGame = game;
    document.getElementById("servers").scrollIntoView({
        behavior: "smooth"
    });
    renderServers();
}

function showServer(name) {
    alert("صفحه اختصاصی " + name + " به‌زودی فعال می‌شود.");
}

function changeLanguage() {
    alert("نسخه انگلیسی در مرحله توسعه است.");
}

renderServers();
