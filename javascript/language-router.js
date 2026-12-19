(function () {
    var script = document.currentScript;
    var languages = navigator.languages || [navigator.language || "en"];
    var locale = "en";

    for (var i = 0; i < languages.length; i++) {
        var language = languages[i].toLowerCase();
        if (language.indexOf("zh") === 0) {
            locale = "zh-cn";
            break;
        }
        if (language.indexOf("ja") === 0) {
            locale = "ja";
            break;
        }
        if (language.indexOf("es") === 0) {
            locale = "es";
            break;
        }
        if (language.indexOf("en") === 0) {
            locale = "en";
            break;
        }
    }

    window.location.replace("./" + locale + "/" + (script.dataset.destination || ""));
}());
