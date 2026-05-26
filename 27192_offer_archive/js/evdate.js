if (document.body.classList.contains("ev-date")) {
    document.addEventListener("DOMContentLoaded", Datee);

    function Datee() {
        var c = 86400000,
            k = 90,
            h, e = "cz",
            l = false,
            a = new Date();
        switch (e) {
            case "lv":
                h = ["Janvāris", "Februāris", "Marts", "Aprīlis", "other/Maijs", "other/Jūnijs", "other/Jūlijs", "Augusts", "Septembris", "Oktobris", "Novembris", "Decembris"];
                break;
            case "lt":
                h = ["Sausis", "Vasaris", "Kovas", "Balandis", "Gegužės", "Birželis", "Liepa", "Rugpjūtis", "Rugsėjis", "Spalis", "Lapkritis", "Gruodis"];
                break;
            case "it":
                h = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];
                break;
            case "es":
                h = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
                break;
            case "fr":
                h = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
                break;
            case "pt":
                h = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                break;
            case "de":
                h = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
                break;
            case "bg":
                h = ["Януари", "Февруари", "Март", "Април", "Май", "Юни", "Юли", "Август", "Септември", "Октомври", "Ноември", "Декември"];
                break;
            case "pl":
                h = ["Stycznia", "Lutego", "Marca", "Kwietnia", "Maja", "Czerwca", "Lipca", "Sierpnia", "Września", "Października", "Listopada", "Grudnia"];
                break;
            case "ro":
                h = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
                break;
            case "id":
                h = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "Nopember", "Desember"];
                break;
            case "hu":
                h = ["Január", "Február", "Március", "Április", "Május", "Június", "Július", "Augusztus", "Szeptember", "Október", "November", "December"];
                break;
            case "gr":
            case "cy":
                h = ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"];
                break;
            case "ar":
                h = ["يناير", "فبراير", "مسيرة", "أبريل", "قد", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
                break;
            case "th":
                h = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
                break;
            case "ru":
                h = ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"];
                break;
            case "ua":
                h = ["Січня", "Лютого", "Березня", "Квітня", "Травня", "Червня", "Липня", "Серпня", "Вересня", "Жовтня", "Листопада", "Грудня"];
                break;
            case "en":
                h = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                break;
            case "ge":
                h = ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"];
                break;
            case "kz":
                h = ["Қаңтар", "Ақпан", "Марш", "Сәуір", "Мүмкін", "Маусым", "Шілде", "Тамыз", "Қыркүйек", "Қазан", "Қараша", "Желтоқсан"];
                break;
            case "sk":
                h = ["január", "február", "marec", "apríl", "máj", "júna", "júl", "august", "septembra", "október", "november", "december"];
                break;
            case "cz":
                h = ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"];
                break;
            case "hr":
                h = ["siječanj", "veljača", "ožujak", "travanj", "svibanj", "lipanj", "srpanj", "kolovoz", "rujan", "listopad", "studeni", "prosinac"];
                break;
            case "sl":
                h = ["Januarja", "Februarja", "Marca", "Aprila", "Maja", "Junija", "Julija", "Avgusta", "Septembra", "Oktobra", "Novembra", "Decembra"];
                break;
            case "nl":
                h = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
                break;
            case "vi":
                h = ["tháng một", "tháng hai", "diễu hành", "tháng tư", "có thể", "tháng sáu", "tháng bảy", "tháng tám", "tháng chín", "tháng mười", "tháng mười một", "Tháng 12"];
                break;
            case "my":
                h = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
                break;
            case "mm":
                h = ["ဇန်နဝါရီ", "ဖေဖော်ဝါရီလ", "ချီတက်", ".ပြီလ", "မေ", "ဇွန်", "ဇူလိုင်", "သြဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"];
                break;
            case "in":
                h = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
                break;
            case "tw":
                h = ["一月", "二月", "行軍", "四月", "可能", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
                break;
            case "bd":
                h = ["জানুয়ারী", "ফেব্রুয়ারি", "এপ্রিল", "মে", "জুন", "জুলাই", "অগাস্ট", "অগাস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
                break
        }
        if (l) {
            for (var o = 0; o < h.length; o++) {
                h[o] = h[o].slice(0, 3).toLowerCase()
            }
        }
        for (var j = 0; j < k; j++) {
            var n = "date-" + j,
                q = document.getElementsByClassName(n),
                r = new Date(a.getTime() - j * c),
                m = 0;
            var d = g(q);
            d = b(d);
            for (var o = 0; o < q.length; o++) {
                var s = q[o].dataset;
                if (s.format) {
                    q[o].innerHTML = p(r, s.format)
                } else {
                    q[o].innerHTML = p(r)
                }
                if (/\btime\b/.test(q[o].className)) {
                    q[o].innerHTML += " " + d[m];
                    m++
                }
            }
        }
        for (var j = 0; j < k; j++) {
            var n = "date" + j,
                q = document.getElementsByClassName(n),
                r = new Date(a.getTime() + j * c),
                m = 0;
            var d = g(q);
            d = b(d);
            for (var o = 0; o < q.length; o++) {
                var s = q[o].dataset;
                if (s.format) {
                    q[o].innerHTML = p(r, s.format)
                } else {
                    q[o].innerHTML = p(r)
                }
            }
        }

        function g(u, t) {
            var w = [];
            for (var v = 0; v < u.length; v++) {
                if (u[v].className.match(/\btime\b/)) {
                    w.push(f())
                }
            }
            if (t) {
                w.sort(function (x, i) {
                    return i - x
                })
            } else {
                w.sort(function (x, i) {
                    return x - i
                })
            }
            return w
        }

        function f() {
            return Math.round(0 + Math.random() * 1440)
        }

        function b(u) {
            var z = [];
            for (var w = 0; w < u.length; w++) {
                var y = Math.floor(u[w] / 60),
                    x = u[w] % 60,
                    t = y < 10 ? "0" + y : y,
                    v = x < 10 ? "0" + x : x;
                z.push(t + ":" + v)
            }
            return z
        }

        function p(v, u) {
            var i = "",
                t = v.getDate(),
                x = v.getFullYear(),
                y = v.getMonth() + 1,
                w = u || true;
            switch (w) {
                case "yyyy":
                    i += "" + x;
                    return i;
                case "yyyy-1":
                    i += "" + x - 1;
                    return i;
                case "yyyy-2":
                    i += "" + x - 2;
                    return i;
                case "mm.dd.yyyy":
                    i += y < 10 ? "0" + y : y;
                    i += ".";
                    i += t < 10 ? "0" + t : t;
                    i += "." + x;
                    return i;
                case "month":
                    i += h[y - 1].toLowerCase();
                    return i;
                case "dd":
                    i += t < 10 ? "0" + t : t;
                    return i;
                case "dd month":
                    i += t < 10 ? "0" + t : t;
                    i += " ";
                    i += h[y - 1].toLowerCase();
                    return i;
                case "dd month yyyy":
                    i += t < 10 ? "0" + t : t;
                    i += " ";
                    i += h[y - 1].toLowerCase();
                    i += " " + x;
                    return i;
                case "day dd, month yyyy":
                    var z = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
                    i += z[new Date(x, y - 1, t).getDay()];
                    i += " ";
                    i += t < 10 ? "0" + t : t;
                    i += " ";
                    i += h[y - 1];
                    i += " " + x;
                    return i;
                case "dd/mm/yyyy":
                    i += t < 10 ? "0" + t : t;
                    i += "/";
                    i += y < 10 ? "0" + y : y;
                    i += "/" + x;
                    return i;
                case "dd-mm-yyyy":
                    i += t < 10 ? "0" + t : t;
                    i += "-";
                    i += y < 10 ? "0" + y : y;
                    i += "-" + x;
                    return i;
                default:
                    i += t < 10 ? "0" + t : t;
                    i += ".";
                    i += y < 10 ? "0" + y : y;
                    i += "." + x;
                    return i
            }
        }
    }
}


// к блоку прописать класс date-...9

// в body должен быть прописан класс ev-date