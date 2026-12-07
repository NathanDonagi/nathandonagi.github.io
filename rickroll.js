// Autoplay the rickroll. Browsers often block autoplay with sound, so if the
// unmuted start is blocked, play muted and unmute on the visitor's first interaction.
function onYouTubeIframeAPIReady() {
  var player = new YT.Player('player', {
    videoId: 'dQw4w9WgXcQ',
    playerVars: { autoplay: 1, playsinline: 1 },
    events: {
      onReady: function (e) {
        e.target.playVideo();
        setTimeout(function () {
          if (player.getPlayerState() !== YT.PlayerState.PLAYING) {
            player.mute();
            player.playVideo();
            var unmute = function () {
              player.unMute();
              player.playVideo();
              ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (t) {
                window.removeEventListener(t, unmute);
              });
            };
            ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (t) {
              window.addEventListener(t, unmute);
            });
          }
        }, 800);
      }
    }
  });
}
