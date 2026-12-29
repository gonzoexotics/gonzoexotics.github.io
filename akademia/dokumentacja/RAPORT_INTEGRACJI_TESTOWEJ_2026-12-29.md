# Akademia Gonzo Exotics — integracja PL/EN — etap testowy
**Status: NIE SCALAĆ DO MAIN / NIE PUBLIKOWAĆ.** 29.12.2026.

## Bezpieczeństwo
- Repozytorium: gonzoexotics/gonzoexotics.github.io.
- Stan bazowy main oraz kopia backup-przed-akademia-2026-12-29: 6eb401bff17a6122c4d767790de61eba6c134a3c.
- Gałąź robocza: akademia-pl-en-2026-12-29. Nie dotykać main, dopóki brakujące testy i tłumaczenie nie zostaną ukończone.
- Na czterech nowych stronach noindex,nofollow. Na tym etapie nie zmieniono sitemap.xml. Na podglądach tag produkcyjny nie ładuje się nawet po zgodzie na analitykę.

## Wykonane
- Dwie strony główne Akademii (PL/EN) z zaakceptowanego projektu, wspólnym nagłówkiem, stopką i istniejącą nawigacją. Ta sama autorska fotografia, bez zmian danych.
- Dwa kafelki w istniejących sekcjach zasobów. Dokładność zmian zweryfikowana przez odjęcie nowych fragmentów od stron głównych i porównanie z plikami bazowymi.
- Dodano link za Bazą Wiedzy przed Narzędziami oraz idempotentne rozszerzenie wspólnej nawigacji. Na desktopie dozwolono zawinięcie wiersza tylko po dodaniu linku, aby ograniczyć ryzyko przepełnienia.
- Zintegrowano kompletny zaakceptowany kurs PL V4. Zachowano wszystkie 27 plików fotograficznych, CSS V4, treść, odpowiedzi i klucze danych. Zmiany w JS kursu: wyłącznie ścieżki fotografii i wywołania analityki po faktycznych akcjach.
- Zachowano oryginalną logikę importu V2/V3/V4; dane użytkownika są lokalne. Przeniesienie z pliku lokalnego lub innego urządzenia wymaga eksportu/importu JSON.
- Canonical, hreflang, meta title/description, Open Graph, Schema.org Course dla dostępnej PL wersji. Dodano statyczny program PL dla użytkowników bez JS. Indeksowanie przez wyszukiwarkę wymaga weryfikacji po publikacji.
- Przełącznik języków zachowuje dozwolone skróty tras (hash), nie przesyła notatek. EN strona docelowa na razie jawnie informuje, że nie jest pełnym kursem.
- Analityka: 11 zdarzeń ze specyfikacji, ta sama dotychczasowa usługa GA4, tylko po zgodzie, bez dodatkowego ładowania tagu, whitelist kluczy, bez nazwisk, notatek i treści odpowiedzi. Zdarzenia z podglądów nie są przesyłane. Dodano komunikat o zakresie statystyk wyłącznie na Akademii. Pozostałe mechanizmy analityki niezmienione.
- Tłumaczenie robocze: pełne 40 pytań egzaminacyjnych wraz z opcjami i wyjaśnieniami (10 krytycznych, identyczna kolejność i indeksy poprawnych odpowiedzi); 8 nazw modułów, 24 tytuły i wprowadzenia do lekcji. Dane w dokumentacja/translation/ — nie udają kompletnego kursu EN. W prawnych pytaniach zaznaczono Polskę i UE, przeliczono część jednostek. Pełne tłumaczenie wymaga dalszej redakcji.

## Testy faktyczne
1. Test funkcjonalny JavaScript w Node VM (symulowany DOM i localStorage): migracja V2/V3, wszystkie 24 renderery lekcji, 7 ekranów, 120 odpowiedzi, formularze i zapis planera, progi 31/40 i 32/40, 39/40 z błędnym krytycznym nie zalicza, wszystkie 10 krytycznych, 40/40 zalicza, reset izolowany, ochrona wadliwej kopii, eksport/import danych na poziomie logiki, drukowane HTML czterech kart, checklist, planu, awarii, notatek, dziennika i certyfikatu. ZALICZONO.
2. Statyczne porównanie stron głównych przed/po: odjęcie wyłącznie linku i kafelka przywraca identyczny tekst HTML. ZALICZONO.
3. Porównanie 27 fotografii i arkusza CSS kursu: dokładna równość bajtów. ZALICZONO.
4. Metadane, canonical, hreflang, noindex na czterech stronach, struktura stron głównych, składnia wszystkich modyfikowanych JS: ZALICZONO.
5. Node z atrapą GA4 i storage: 11 nazw zdarzeń, odmowa / staging / inna domena bez zdarzeń, deduplikacja powtórnego renderowania i sesji w obrębie języków, allowlista parametrów. ZALICZONO WYŁĄCZNIE W SYMULACJI.

## Niezaliczone / niewykonane — blokady publikacji
- Nieukończone pełne tłumaczenie wszystkich treści i UI EN (lekcje, pytania sprawdzające, ćwiczenia, karty, materiały, wydruki, komunikaty, podpisy, pełna terminologia i jednostki); brak działającego kursu EN. Nie wystawiać atrap jako kursu.
- Próba uruchomienia Chromium/Playwright nieudana: wrapper /usr/bin/chromium odwołuje się do brakującego pliku /usr/lib/chromium/chromium. Nie ma możliwości potwierdzenia renderowania w przeglądarce ani fizycznego iPhone Safari / Android Chrome / tabletu. Test Node nie jest testem wizualnym, drukiem fizycznym ani pomiarem wydajności.
- Brak potwierdzenia pełnej nawigacji na wszystkich dotychczasowych podstronach, renderowania obu wersji w zakresie 320–1920 px, brak testów linków i regresji całego serwisu na środowisku testowym oraz rzeczywistego DebugView GA4.
- Nie sprawdzono skojarzeń stron z rzeczywistą konfiguracją GA4 w panelu, raportów, indeksowania ani wydruków A4/PDF.

## Następne kroki przed merge
1. Dokończyć tłumaczenie i profesjonalną korektę; utrzymać identyczne identyfikatory, quizy i opcje, wspólny key localStorage, 27 wspólnych fotografii pod istniejącym katalogiem.
2. Zastąpić stronę EN pełną aplikacją z tym samym CSS oraz przełącznikiem zachowującym hash, z usunięciem komunikatów roboczych.
3. Zweryfikować politykę prywatności i opis nowych zdarzeń GA4, spiąć oba kursy, dodać realne Schema.org dla EN, przetestować indexability i faktyczne wysyłanie zdarzeń z zaakceptowanej konfiguracji.
4. W bezpiecznym środowisku przeglądarkowym przetestować 320–1920 px, iPhone Safari, Android Chrome, tablety, przejście PL→EN→PL we wszystkich widokach, zachowanie danych i wyniku, wydruki A4/PDF, import/eksport, linki, pełne menu, regresje kalkulatorów, Gonzo Genetics Lab, Dziennika, e-booków, newslettera i pobrań PDF.
5. Po pozytywnej weryfikacji sprawdzić aktualny SHA main oraz konflikt z ewentualnymi równoległymi zmianami. Dodać cztery URL-e do istniejącej sitemap.xml bez usuwania innych wpisów; dopiero w finalnym commicie usunąć noindex,nofollow i znaczniki robocze z czterech gotowych stron. Zatwierdzić i scalić wyłącznie zmiany Akademii.
6. Po publikacji sprawdzić realne URL-e, zasoby, canonical, hreflang, sitemap, consent i regresję. Przy błędach wycofać wyłącznie commit merge Akademii (git revert -m 1 SHA_MERGE; przy squash: git revert SHA). Nie resetować main do starej kopii, ponieważ mogły powstać inne zmiany.
7. Dodawanie przyszłych kursów: katalog kursu w odpowiednim języku, wspólne zasoby, nowy stabilny course_id i odrębny klucz storage, wpis w odpowiedniej stronie głównej i mapie witryny. Karty wyświetlane tylko dla kursów dostępnych.
