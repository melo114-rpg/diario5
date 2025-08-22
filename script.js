<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Um Diário Digital</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/digi-grotesk">
</head>
<body>

        <audio id="message-sound" src="new-notification-09-352705.mp3" preload="auto"></audio>
    <audio id="glitch-sound" src="electronic-glitch-98287.mp3" preload="auto"></audio>

    <div class="container">
        <div class="chat-box" id="chat-box">
            <p class="message bot-message">
                <span class="initials">S:</span> Ella?
            </p>
        </div>
        <div class="input-container">
            <input type="text" id="user-input" placeholder="Escreva aqui...">
        </div>
    </div>

    <div id="glitch-overlay" class="glitch-overlay"></div>

    <script src="script.js"></script>
</body>
</html>