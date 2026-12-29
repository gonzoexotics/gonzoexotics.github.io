# Akademia Gonzo Exotics — PL/EN — raport wdrożeniowy
29 grudnia 2026 r. · V4 FINAL

## Zakres
- Cztery strony: https://gonzoexotics.pl/akademia/ · https://gonzoexotics.pl/akademia/pierwszy-waz/ · https://gonzoexotics.pl/english/academy/ · https://gonzoexotics.pl/english/academy/first-snake/.
- Stan bazowy main i niezmieniana kopia backup-przed-akademia-2026-12-29: 6eb401bff17a6122c4d767790de61eba6c134a3c. Gałąź weryfikacyjna akademia-pl-en-2026-12-29, sprawdzony commit c70e3d74b784e9ac2fa74eebf71f508e7585cdc6.
- Nowe strony Akademii korzystają ze wspólnych stylów i mechanizmów nawigacji, zachowują zaakceptowane czarno-złote landing pages, fotografię Corallus caninus i jeden dostępny kurs. Polska aplikacja zachowuje wygląd i treść V4.
- Tłumaczenie EN obejmuje wszystkie 8 modułów, 24 lekcje, 150 sekcji, 120 pytań lekcyjnych i 40 egzaminacyjnych, 10 krytycznych, 4 karty, 5 procedur, 6 przykładów praktycznych, 17 pól planu, checklisty, słowniczki, tabele, podpisy, 30 pytań archiwum V2, UI, komunikaty i wydruki. Imperialne odpowiedniki podano w kluczowych materiałach, polskie i unijne przepisy oznaczono jako lokalne. Tłumaczenie AI; nie przeszło niezależnej redakcji native speakera i lekarza gadów.
- Wszystkie 27 zdjęć i punkty kadrowania są współdzielone; pliki fotograficzne oraz CSS identyczne bajtowo z zaakceptowanym V4. Licencje i bibliografia: osobne pliki.
- Oba języki używają identycznego klucza storage, identyfikatorów, typów zdarzeń dziennika, tras hash i kolejności odpowiedzi; treść wpisów użytkownika nie jest tłumaczona ani wysyłana. Przeniesienie między urządzeniami/originami wymaga eksportu/importu JSON.
- 11 zdarzeń GA4; jedna dotychczasowa usługa, zgoda, allowlista wyłącznie identyfikatorów kursu/lekcji, języka i typu materiału. Podglądy nie ładują produkcyjnego tagu. Brak zmian istniejących zdarzeń e-booków/PDF.
- Oba języki: canonical, hreflang, meta title/description, Open Graph, Schema.org Course oraz statyczny program bez JS. Dodano 4 adresy do istniejącej sitemap bez usunięcia 118 poprzednich. Każda strona posiada samodzielny canonical. Dopuszczono indeksację wyłącznie czterech gotowych nowych stron. Fragmenty hash lekcji nie są samodzielnymi adresami indeksowanymi przez Google; statyczny program opisuje 24 lekcje.

## Lista istniejących zmodyfikowanych plików (6)
- index.html — tylko nowy link i kafelek.
- english/home/index.html — tylko nowy link i kafelek.
- assets/js/navigation-groups.v1.js — idempotentne rozszerzenie wspólnej nawigacji.
- assets/css/navigation-groups.v1.css — ograniczenie ryzyka przepełnienia menu po dodaniu jednego linku.
- script.js — dodatek do tekstu zgody i izolacja analityki podglądów; dotychczasowy GA4 bez zmian.
- sitemap.xml — tylko cztery nowe wpisy.
Nowe zasoby: akademia/index.html, akademia/pierwszy-waz/index.html, akademia/pierwszy-waz/assets/academy-v4.js i .css, katalog photos/ (27 zdjęć), english/academy/index.html, english/academy/first-snake/index.html, english/academy/first-snake/assets/academy-v4-en.js; assets/css/academy-course-site.v1.css, assets/css/academy-landing.v1.css, assets/js/academy-analytics.v1.js, assets/js/academy-language.v1.js, akademia/dokumentacja/ (bibliografia, licencje i raporty). Workflow, kod testów oraz robocze pliki tłumaczenia pozostają wyłącznie na gałęzi weryfikacyjnej.

## Testy faktyczne przed publikacją
1. Node VM PL i EN: 24 renderery w każdym języku, 7 ekranów per język; identyczność 120 indeksów odpowiedzi, 40 indeksów egzaminu, 10 krytycznych, 30 archiwalnych, 27 zdjęć i parametrów kadru, 63 URL źródeł, stabilnych kluczy pól i materiałów — PASS.
2. Node VM: PL→EN→PL zachowuje 24 zaliczenia, notatki, ćwiczenia, plan, dziennik, częściowo rozwiązany egzamin i wynik; V2/V3 → EN V4 → PL V4 oraz oryginalne klucze bez modyfikacji — PASS.
3. Progi: 31/40 nie zalicza; 32/40 ze wszystkimi 10 krytycznymi zalicza; 39/40 z błędnym krytycznym nie zalicza; 40/40 zalicza. Wydruki HTML kart, procedur, planu, dziennika, checklist, notatek i certyfikatu obu wersji — PASS (VM, nie fizyczny wydruk).
4. Porównanie stron głównych przed/po: odjęcie wyłącznie linku i kafelka przywraca identyczny tekst HTML. Równość 27 zdjęć i CSS kursu, poprawna struktura meta i składnia JS — PASS.
5. Node z atrapą GA4/storage: 11 nazw zdarzeń, odmowa / staging / inna domena bez zdarzeń, deduplikacja powtórnego renderowania i sesji, allowlista parametrów — PASS (symulacja).
6. Realne silniki przeglądarek, uruchomione w bezpłatnym standardowym runnerze GitHub Actions — Chromium i WebKit — PASS, run nr 2: https://github.com/gonzoexotics/gonzoexotics.github.io/actions/runs/52565100833 . W obu: 320, 390, 768, 1280, 1920 px, brak wykrytego poziomego przewijania dokumentu, wszystkie 48 lekcji PL+EN, materiały oraz strony startowe, rzeczywiste odczytanie fotografii z prawidłowymi wymiarami, nawigacja menu, 120 kliknięć odpowiedzi i zaliczenie lekcji; egzamin przełączony PL→EN w połowie, wynik 40/40, powrót EN→PL, zapis notatek i planu, wywołanie wydruku certyfikatu, JSON export/import/reload, bez błędów pageerror. W Chromium wygenerowano plik PDF A4 certyfikatu.
7. Regresja w obu silnikach: otwarcie 13 istniejących stron (PL/EN baza wiedzy, narzędzia, kalkulatory, Genetics Lab, biblioteka, książki i galeria), wspólna nawigacja i kontrola dostępnych elementów formularzy. Bez wykonywania płatności, wysyłania e-maila lub danych formularza zewnętrznego. W pierwszej próbie testu wymuszone kliknięcie nie zaliczyło jednej lekcji (run 52564447307); w poprawionym teście normalne kliknięcia i weryfikacja każdej odpowiedzi zakończyły się powodzeniem w obu silnikach, bez zmiany kodu kursu.
8. Źródła i licencje: 63 URL w obu wydaniach zachowano z V4; wcześniejsza weryfikacja jest w WERYFIKACJA_ZRODEL.csv. SASH blokował bezpośrednią weryfikację antybotową, choć treść była indeksowana. Nie udawano ponownego pełnego testu wszystkich zewnętrznych usług.

## Granice weryfikacji
Chromium i WebKit z rzeczywistym renderowaniem w automatyzacji nie są fizycznym iPhone Safari / Android Chrome / tabletem. Nie przeprowadzono ponownej niezależnej wizualnej oceny wszystkich kompozycji na fizycznych urządzeniach, fizycznych wydruków i ich kontroli każdego arkusza, pełnego pomiaru wydajności starszych telefonów, testów transakcji/Newslettera ani zalogowania do rzeczywistych danych Dziennika. Nie potwierdzono panelu DebugView GA4 ani indeksacji w Google Search Console. Rozdzielono testy rzeczywiste od symulacji: nie wysyłano danych testowych do produkcyjnego Analytics.

## Wdrożenie i rollback
Wdrożenie jedną izolowaną zmianą produkcyjną po potwierdzonych testach. W razie regresji: git revert SHA_WDROZENIA (nie resetować main do starej kopii; późniejsze zmiany muszą pozostać). Kopia pełnego wcześniejszego stanu backup-przed-akademia-2026-12-29. Gałąź weryfikacyjna zachowuje noindex oraz testy.
Dodawanie kursu: osobne katalogi PL/EN, wspólne zasoby, odrębny stabilny course_id i klucz pamięci, karta na odpowiednich landingach, wpis w sitemap; tylko rzeczywiście dostępne kursy.
