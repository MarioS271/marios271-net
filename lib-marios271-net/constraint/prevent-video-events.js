document.addEventListener('DOMContentLoaded', () => {
    var elements = document.querySelectorAll('video');

    elements.forEach(function (element) {
        element.addEventListener('webkitfullscreenchange', function (e) {
            if (!document.webkitFullscreenElement) {
                document.webkitExitFullscreen();
            }
        });
        element.addEventListener('mozfullscreenchange', function (e) {
            if (!document.mozFullScreenElement) {
                document.mozCancelFullScreen();
            }
        });
        element.addEventListener('fullscreenchange', function (e) {
            if (!document.fullscreenElement) {
                document.exitFullscreen();
            }
        });
    });
})