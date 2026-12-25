# Styl tekstów Gonzo Exotics

Pisz jak człowiek, nie jak AI. Unikaj sztywnego, korporacyjnego języka, sztucznych wstępów (np. „Oto lista...”, „Oczywiście!”) i lania wody. Używaj naturalnego, luźnego tonu, zróżnicowanej długości zdań i potocznego słownictwa. Pisz tak, jakbyś opowiadał to znajomemu przy kawie – z charakterem, lekkim luzem i konkretami.

Ta zasada uzupełnia pozostałe wymogi redakcyjne projektu: nie wymyślaj doświadczeń ani źródeł, wyraźnie oddzielaj obserwację od faktów o gatunku i nie przedstawiaj oswojonego zwierzęcia jako udomowionego.

## Publikacja wpisów blogowych

- Nowe wpisy publikuj zawsze równolegle w pełnej wersji polskiej i angielskiej. Łącz odpowiedniki przełącznikiem języka i wzajemnymi hreflang, z osobnym canonical dla każdej wersji.
- Nie dodawaj widocznych podpisów pod zdjęciami ani napisów opisujących zdjęcia na fotografiach w żadnym wpisie blogowym PL lub EN. Zachowuj opisowe atrybuty alt dla dostępności.
- Wymagane informacje o autorach i licencjach zewnętrznych fotografii umieszczaj w sekcji źródeł lub zbiorczych informacji o prawach do zdjęć, a nie pod zdjęciami.

## Instagram Gonzo Exotics

- Jedyny zatwierdzony adres to https://www.instagram.com/gonzo.terrarystyka/ (nazwa @gonzo.terrarystyka). Używaj go w obu wersjach językowych strony, metadanych i materiałach marki. Nie przywracaj innych adresów na podstawie starszych plików.

## Standard nagłówka artykułów (PL i EN, od 24.12.2026)

- Kolejność: tytuł H1, bezpośrednio pod nim dwa czytelne odnośniki społecznościowe, zdjęcie główne, pozostałe elementy artykułu i bibliografia (jeśli występuje). Odnośniki muszą znajdować się przed zdjęciem także w kolejności DOM i na telefonie.
- Używaj wspólnego arkusza `/assets/css/article-social-standard.v1.css` i istniejącego wzorca z artykułu `baza-wiedzy/corallus-caninus-kopulacje-bez-potomstwa.html` oraz jego angielskiej wersji. Klasy: `article-social-standard`, `article-heading`, `article-social-links`, `article-social-link`. Dwa statyczne linki z ikonami i nazwami, dostosowanymi do języka strony: Instagram Gonzo Exotics oraz Grupa terrarystyczna Gonzo Exotics na Facebooku / Gonzo Exotics Facebook group.
- Adresy: https://www.instagram.com/gonzo.terrarystyka/ i https://www.facebook.com/groups/1570305001466011/. Oba z `target="_blank" rel="noopener noreferrer"`, bez zależności od JS. Nie usuwaj istniejących końcowych odnośników, jeśli są częścią zatwierdzonego tekstu.
- Fotografie mają zachowywać proporcje, bez deformacji lub generatywnej zmiany wyglądu zwierząt. Stosuj poprawne alt i width/height, preferuj WebP w wysokiej jakości oraz loading="lazy" dla zdjęć w treści; główne zdjęcie ładowane eager. Nie dodawaj widocznych podpisów.
- Uzupełniaj obie bazy wiedzy, sitemap.xml i feed.xml. Sprawdzaj canonical, wzajemne hreflang, linki, widok mobilny i rzeczywiście opublikowane strony.

## Jeden najnowszy artykuł (PL i EN)

- „Nowy wpis” / „New article” to zawsze dokładnie jeden, ostatnio opublikowany artykuł, w obu językach. Dotyczy strony głównej i bazy wiedzy. Przy każdej publikacji zastąp zawartość istniejącego pojedynczego odnośnika `data-latest-article="pl"` / `data-latest-article="en"`, nie dodawaj kolejnej sekcji ani kolejnego oznaczenia „Nowy wpis”.
- Poprzedni artykuł pozostaje bez zmian pod dotychczasowym adresem i w swojej kategorii, RSS oraz mapie witryny. Nie usuwaj treści ani linków działowych. W archiwum może pozostać zwykła karta, bez oznaczenia o nowości.
- Kanał `feed.xml` musi mieć prawidłowe `pubDate` dla obu wersji nowego artykułu. Wspólny skrypt `/assets/js/latest-article.v1.js` odświeża istniejący pojedynczy slot na podstawie najnowszego wpisu RSS dla danego języka. Aktualizuj także statyczny fallback w czterech stronach: `index.html`, `baza-wiedzy.html`, `english/home/index.html`, `english/knowledge/index.html` (ważne dla SEO i użytkowników bez JS).
- Przy korekcie istniejącego artykułu nie zmieniaj jego pierwotnego czasu publikacji w RSS ani kolejności. Zweryfikuj, że każdy z czterech widoków zawiera dokładnie jeden slot i wszystkie poprzednie artykuły są dostępne w swoich działach.

## Odnośniki do grupy FB przy darmowych materiałach

- Każda nowo dodawana karta materiału informacyjnego do pobrania w darmowej bibliotece Gonzo Exotics musi mieć bezpośrednio pod przyciskiem „Pobierz bezpłatnie” link „Dołącz do grupy na FB →” z adresem https://facebook.com/groups/1570305001466011/, otwierany w nowej karcie (`target="_blank" rel="noopener noreferrer"`). Zachowaj wielkość czcionki taką samą jak w przycisku pobierania i używaj klasy `shelf-facebook-link`. W wersji angielskiej stosuj odpowiednik językowy. Nie modyfikuj mechanizmu pobierania ani newslettera.
- Nad kartami zachowaj jeden klikalny pasek `shelf-facebook-banner` z dotychczasową treścią, ciemnym tłem, złotym obramowaniem i kremowym tekstem o grubości 600. Nie dodawaj nowego paska dla każdej karty.
- Przed publikacją nowego materiału sprawdź, czy pod jego przyciskiem pobierania znajduje się odnośnik FB i czy działa on w nowej karcie.

## Stałe przypisanie do kategorii i karty gatunku

- Każdy nowy artykuł musi od momentu publikacji występować równocześnie w pojedynczym wyróżnieniu „Nowy wpis” / „New article” oraz w stałym spisie właściwej kategorii w Bazie wiedzy (PL i EN). Jeżeli dotyczy gatunku, w obu wersjach jego podstrony w sekcji „Baza wiedzy o [gatunku]” / „Knowledge base on [species]” dodaj również stały odnośnik do artykułu.
- Przy następnym wpisie zastępuj wyłącznie zawartość wyróżnienia. Nie usuwaj linków poprzedniego artykułu z żadnego spisu kategorii ani z karty gatunku. Jeśli brakuje któregoś linku, przywróć go bez zmieniania artykułu. Aktualizuj licznik materiałów w odpowiedniej kategorii, jeżeli występuje.
- Po wdrożeniu sprawdź na publicznej stronie: otwartą kategorię w Bazie wiedzy, kartę gatunku, jedyny najnowszy wpis oraz bezpośrednią dostępność obu artykułów, w językach PL i EN. Nie wystarczy sprawdzić, czy plik artykułu istnieje w repozytorium.

## Spójność wyglądu i pełnego archiwum Bazy wiedzy (PL i EN)

- W obu wersjach Bazy wiedzy po nagłówku umieszczaj pojedynczą sekcję „Nowy wpis” / „New article”, a następnie sześć rozwijanych działów ze zdjęciami w tej samej kolejności, z tym samym układem responsywnym i licznikami. Wersja PL jest wzorcem układu, nie usuwaj istniejących adresów i odnośników.
- Każdy materiał musi mieć odpowiednik w spisie właściwego działu w obu językach. Jeżeli nie ma jeszcze opublikowanego tłumaczenia, zachowaj działający link do PL, oznacz go „(PL)” oraz hreflang="pl"; po publikacji tłumaczenia zastąp go właściwym angielskim URL. Nie twórz odnośników do nieistniejących stron.
- Przy publikacji lub zmianie układu porównaj listę wszystkich plików artykułów z zawartością kategorii oraz kart gatunków. Sprawdź zgodność zdjęć, liczników, linków i położenia najnowszego wpisu na obu publicznych stronach.
