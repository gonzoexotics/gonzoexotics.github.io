# Gonzo Genetics Lab — instrukcja / guide

## Szybki start

Otwórz samodzielny Gonzo-Genetics-Lab.html w przeglądarce. Nie wymaga konta, ChatGPT ani połączenia z internetem. Podgląd załącznika może blokować skrypty — pobierz plik i otwórz go samodzielnie.

1. Wybierz gatunek po nazwie łacińskiej, polskiej lub angielskiej.
2. Wyszukaj cechy samca i samicy. Podpowiedź wskazuje konkretny wariant; nieznana nazwa nie jest automatycznie rozpoznawana.
3. Dla każdej wybranej pozycji uzupełnij oboje rodziców. „Nieznany” nie oznacza braku cechy. „Bez tej cechy” wybieraj świadomie.
4. Wybierz widoczną odmianę, nosiciela (het), dwie kopie albo possible het 50% / 2/3. Przy cechach jednej grupy wybierz dokładną parę alleli z listy.
5. Oblicz. Wynik dotyczy genotypów pojedynczego potomka przy poczęciu. 25% nie oznacza jednego takiego młodego w każdym lęgu czterech jaj.
6. W symulatorze lęgu wybierz cel i liczbę potomków. Przy niepewnym nosicielstwie rodzic zachowuje jeden genotyp przez cały lęg.

Zaawansowany widok udostępnia loci, dokładne genotypy, skorelowane scenariusze i fazę sprzężenia. Wszystkie moduły nadal korzystają z tego samego silnika. Zmiana cech rozpoczyna nowy rodowód w bieżącym formularzu; wcześniej zapisz lub wyeksportuj projekt.

## Jak rozumieć nazwy

| Pojęcie | Znaczenie |
|---|---|
| Genotyp | Warianty genetyczne uwzględnione w obliczeniu. |
| Fenotyp | Obserwowana cecha, np. barwa; może zależeć od kilku genów i środowiska. |
| Allel | Wariant w danym miejscu genomu. |
| Locus | Miejsce lub robocza, hodowlana klasa dziedziczenia; nie zawsze znamy gen molekularny. |
| Homozygota | Dwie kopie tego samego allelu. „Super” to nazwa niektórych takich form. |
| Heterozygota | Dwa różne allele; także dwie różne mutacje wspólnego locus. |
| Nosiciel (het) | Heterozygota przenosząca recesywną mutację bez jej typowego wyglądu. |
| Possible het | Niepewność, czy rodzic jest nosicielem. 2/3 to dokładny ułamek, a nie 66%. |
| Niepełna dominacja | Jedna i dwie kopie dają rozróżnialną ekspresję. Hodowlane „co-dom” często oznacza właśnie to. |
| Kodominacja | Rozpoznawalna ekspresja obu alleli; nie jest synonimem niepełnej dominacji. |
| Kompleks alleliczny | Udokumentowane warianty jednego locus; sam tag „complex” nie stanowi dowodu. |
| Prawdopodobieństwo warunkowe | Szansa w określonej grupie, np. 2/3 nosicieli wśród niewizualnego potomstwa het×het. |
| Sprzężenie | Dziedziczenie zależne od położenia loci; potrzebne są właściwe dane fazy i rekombinacji. |

A/B oceniają konkretny wymiar dowodu: A naukowy, B hodowlany. Brak identyfikacji molekularnej nie wyklucza modelu B. Opisane ryzyko nie daje automatycznie liczby chorych młodych. Kalkulator nie przewiduje dokładnego odcienia, płodności ani długości życia.

## Zapisy

Zapis lokalny dotyczy tej przeglądarki. Eksport JSON jest przenośną kopią zapasową. Dane innej wersji bazy wymagają ponownego sprawdzenia — program zgłosi niezgodność, zamiast po cichu przeliczyć projekt zmienionym modelem. Nie usuwaj starego pliku JSON. Limit importu: 1 MB.

## Próba na prawdziwym telefonie

Otwórz plik w przeglądarce lub na lokalnym podglądzie udostępnionym z komputera wyłącznie w zaufanej sieci. Sprawdź wyszukanie gatunku, dodanie dwóch cech, zmianę het, zamianę rodziców, obliczenie i poziome przewijanie tabeli. Zapisz projekt, zmień język, odtwórz zapis i wykonaj eksport/import JSON. Sprawdź również obrót ekranu. Jeżeli systemowy podgląd plików blokuje skrypty, użyj lokalnego HTTP; nie jest to błąd matematyczny kalkulatora.

## English quick start

Choose a species, search each parent’s morphs, then complete every selected trait for both parents. Unknown means unknown, not wild type. Choose carrier, visual or the exact allele pair and calculate. Results describe conception genotypes, not guaranteed clutch counts, health or survival. Advanced view retains exact genotype and correlated-scenario editing. Save locally and export a JSON backup. A known, compatible older project opens as a migrated copy after an automatic local backup. Changed assumptions and unknown versions require your review and confirmation; keep the original export. A/B evidence grades distinguish scientific support from breeding support and do not require a molecular gene name for every breeding-proven trait.


## Aktualizacja zapisów

Format JSON ma wersję1, a wersja aplikacji i bazy są zapisane oddzielnie. Zmiana samego opisu lub nazw nie blokuje zgodnego modelu z rozpoznanej wersji. Przed migracją powstaje osobna kopia w tej przeglądarce; stary zapis nie jest zastępowany. Gdy zmieniły się założenia albo wersji nie znamy, pojawia się panel przeglądu z oryginałem do pobrania. Potwierdź dopiero po sprawdzeniu rodziców i aktualnych opisów. Jeśli nie można zapisać kopii zapasowej, otwieranie zostanie zatrzymane. Kopie migracji również zależą od danych przeglądarki; eksport do pliku jest kopią niezależną.

## Najważniejsze zmiany —1.0.0-review /13 grudnia2026

- Statystyki wszystkich gatunków powstają z rzeczywistej bazy.
- Ujednolicono Pink Pastel Albino; Purple Phase nie jest jego automatycznym synonimem.
- Spider ma wyłącznie ograniczony model Spider × brak Spider, z ostrzeżeniem; inne połączenia są blokowane.
- Dodano bezpieczne otwieranie zgodnych starszych projektów, kopie i przegląd zmian.
- Dodano podsumowanie rodziców i wyników oraz sześć przykładów.
- Wszystkie obliczenia nadal działają lokalnie, bez kont i płatnych API.

## Short release notes —1.0.0-review

Computed species statistics; corrected Pink Pastel Albino naming; limited standalone Spider transmission with welfare exclusions; compatible-project migration with separate backups and explicit review of changed genetics; pairing summaries and six examples. All calculations remain local.

## Krótki test na fizycznym iPhonie

1. Otwórz zaakceptowany podgląd HTTP/HTTPS w Safari. Lokalny załącznik może otwierać się w podglądzie systemowym, który blokuje skrypty.
2. Wyszukaj pytona, dodaj cechy obu rodziców i wykonaj przykład Mojave × Lesser. Oczekuj czterech wyników po25%.
3. Wpisz nazwę na klawiaturze ekranowej, zamknij ją i obróć telefon; sprawdź zachowanie formularza i przewijanie tabeli.
4. Zapisz projekt, wyeksportuj JSON do Plików i zaimportuj go ponownie. Zmień PL/EN.
5. Otwórz każdy z sześciu modułów. Uruchom przykład lęgu i possible het; sprawdź czytelność i przyciski.
6. Jeżeli masz starszy projekt, sprawdź komunikat migracji i pobranie oryginału. Nie potwierdzaj konfiguracji, której nie rozumiesz.
