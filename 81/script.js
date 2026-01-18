let url = "http://szuflandia.pjwstk.edu.pl/~ppisarski/zad8/dane.php";

let prev = null;          // poprzednie notowania
let last3 = [];           // 3 ostatnie newsy
let rot = 0;              // index do rotatora

function czasTeraz() {
    let d = new Date();
    let hh = String(d.getHours()).padStart(2, "0");
    let mm = String(d.getMinutes()).padStart(2, "0");
    let ss = String(d.getSeconds()).padStart(2, "0");
    return hh + ":" + mm + ":" + ss;
}

function rysujTabele(stock) {
    $("#tabela").html("");

    for (let firma in stock) {
        let kurs = stock[firma];

        let znak = "—";
        let cls = "same";

        if (prev && prev[firma] !== undefined) {
            if (kurs > prev[firma]) { znak = "↑"; cls = "up"; }
            else if (kurs < prev[firma]) { znak = "↓"; cls = "down"; }
        }

        $("#tabela").append(
            "<tr>" +
            "<td>" + firma + "</td>" +
            "<td>" + kurs + "</td>" +
            "<td class='" + cls + "'>" + znak + "</td>" +
            "</tr>"
        );
    }
}

function dodajNews(news) {
    // nie dubluj jeśli zwróci ten sam co poprzednio
    if (last3.length === 0 || last3[0] !== news) {
        last3.unshift(news);
        if (last3.length > 3) last3.pop();
    }
}

function rysujNewsListe() {
    $("#newsLista").html("");
    for (let i = 0; i < last3.length; i++) {
        $("#newsLista").append("<li>" + last3[i] + "</li>");
    }
}

function rotator() {
    if (last3.length === 0) return;
    $("#newsAktualny").text(last3[rot % last3.length]);
    rot++;
}

function pobierz() {
    $("#err").text("");

    $.ajax({
        url: url,
        method: "GET",
        dataType: "json",
        cache: false,
        success: function(data) {
            // data = { stock: {...}, news: "..." }

            rysujTabele(data.stock);

            // dopiero po rysowaniu ustawiamy poprzednie notowania
            prev = data.stock;

            dodajNews(data.news);
            rysujNewsListe();

            $("#czas").text(czasTeraz());
        },
        error: function() {
            $("#err").text("Błąd pobierania danych (link/CORS/internet).");
        }
    });
}

// start
pobierz();
setInterval(pobierz, 5000);

// rotator newsów (żeby było widać że działa)
rotator();
setInterval(rotator, 2000);
