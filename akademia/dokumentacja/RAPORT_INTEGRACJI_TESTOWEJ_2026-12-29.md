# Akademia Gonzo Exotics — PL/EN — integracja testowa 29.12.2026
**Status: pełna aplikacja PL i EN na gałęzi testowej; publikacja dopiero po zaliczeniu testów przeglądarkowych i regresyjnych.**

## Bezpieczeństwo i zakres
- Stan bazowy main + gałąź backup-przed-akademia-2026-12-29: 6eb401bff17a6122c4d767790de61eba6c134a3c. Gałąź robocza: akademia-pl-en-2026-12-29.
- Produkcyjne linki docelowe: /akademia/, /akademia/pierwszy-waz/, /english/academy/, /english/academy/first-snake/. Na gałęzi testowej wszystkie cztery noindex,nofollow; nie zmieniono sitemap.
- Nowe strony główne Akademii używają nawigacji, stopki i istniejącego wspólnego układu. Tylko jedna pozycja menu i kafelek po polsku i angielsku. Nie zmieniono tekstów ani zdjęć innych sekcji.
- Zachowano oryginalną wersję V4 po polsku. Zmiany w JS PL wyłącznie ścieżki fotografii i wywołania analityki po faktycznych akcjach; identyczny CSS V4.
- Tłumaczenie EN obejmuje wszystkie 8 modułów, 24 lekcje, 150 sekcji, 120 pytań lekcyjnych i 40 egzaminacyjnych, 10 krytycznych, 4 karty, 5 procedur, 6 przykładów praktycznych, 17 pól planu, checklisty, słowniczki, tabele, podpisy, 30 pytań archiwum V2, UI, komunikaty i wydruki. Imperialne odpowiedniki w kluczowych materiałach; lokalne przepisy oznaczone jako PL/UE. Źródła i indeksy odpowiedzi niezmienione; tłumaczenie przygotowane przez AI, niezależna językowa korekta specjalisty nieprzeprowadzona.
- Wszystkie 27 zdjęć i punkty kadrowania są współdzielone; pliki fotograficzne oraz CSS identyczne bajtowo z zaakceptowanym V4. Licencje: osobna dokumentacja.
- Oba języki używają identycznego klucza storage, identyfikatorów, wartości typów zdarzeń dziennika, tras hash i kolejności odpowiedzi; treść wpisów użytkownika nie jest tłumaczona ani wysyłana. Przeniesienie między urządzeniami/originami wymaga eksportu/importu JSON.
- 11 zdarzeń GA4; jedna dotychczasowa usługa, zgoda, allowlista wyłącznie anonimowych identyfikatorów kursu/lekcji, języka i typu materiału. Podglądy nie ładują produkcyjnego tagu. Brak zmian istniejących zdarzeń e-booków/PDF.
- Oba języki: canonical, hreflang, meta title/description, Open Graph, Schema.org Course oraz statyczny program bez JS. Sitemap uzupełnić i noindex usunąć dopiero w finalnym commicie.

## Testy faktyczne
1. Test Node VM PL i EN: 24 renderery w każdym języku, 7 ekranów per język; identyczność 120 indeksów odpowiedzi, 40 indeksów egzaminu, 10 krytycznych, 30 archiwalnych, 27 zdjęć i parametrów kadru, 63 URL źródeł, stabilnych kluczy pól i materiałów — PASS.
2. Test Node VM: PL→EN→PL zachowuje 24 zaliczenia, notatki, ćwiczenia, plan, dziennik, częściowo rozwiązany egzamin i wynik; V2/V3 → EN V4 → PL V4 oraz oryginalne klucze bez modyfikacji — PASS.
3. Progi: 31/40 nie zalicza; 32/40 ze wszystkimi 10 krytycznymi zalicza; 39/40 z błędnym krytycznym nie zalicza; 40/40 zalicza. Wydruki HTML kart, procedur, planu, dziennika, checklist, notatek i certyfikatu obu wersji — PASS (VM, nie fizyczny wydruk).
4. Porównanie stron głównych przed/po: odjęcie wyłącznie linku i kafelka przywraca identyczny tekst HTML. Równość 27 zdjęć i CSS kursu, poprawna struktura meta i składnia JS — PASS.
5. Node z atrapą GA4/storage: 11 nazw zdarzeń, odmowa / staging / inna domena bez zdarzeń, deduplikacja powtórnego renderowania i sesji, allowlista parametrów — PASS (symulacja).
6. Test rzeczywistej przeglądarki: przygotowano skrypt Playwright z Chromium/WebKit, szerokości 320/390/768/1280/1920, nawigacja, obrazy, egzamin, zmiana języka i eksport/import, wydruk PDF. Lokalny Chromium nie ma binarnego silnika; procedura CI na odizolowanej gałęzi ma uruchomić test na bezpłatnym standardowym runnerze publicznego repozytorium. Dopóki wynik CI nie jest znany, test NIE jest zaliczony.
7. Fizyczne urządzenia iPhone/Android/tablet, faktyczne DebugView GA4, indeksacja Google, zrzuty wizualne i regresja całego serwisu — wymagają potwierdzenia. Silnik WebKit nie jest fizycznym iPhone Safari. Nie publikować, jeśli brakuje istotnych testów.

## Wdrożenie i rollback
Po testach: sprawdzić aktualny SHA main i brak konfliktów; dodać 4 adresy do istniejącej sitemap bez usuwania innych wpisów i usunąć noindex tylko z 4 produkcyjnych stron. Nie scalać workflow testowego ani skryptów testowych do main. Scalić jedynie Akademię i związane minimalne zmiany menu/kafelków oraz integracji. Po wdrożeniu zweryfikować 4 adresy, zasoby, canonical, hreflang, sitemap, consent i regresję. Gdy pojawi się błąd, wycofać wyłącznie commit merge Akademii (git revert -m 1 SHA_MERGE; przy squash: git revert SHA). Nie resetować main do starej kopii (ryzyko wymazania innych zmian).
Nowy kurs: katalogi PL/EN, wspólne zasoby, odrębny stabilny course_id/klucz pamięci, karta na odpowiednich landingach, wpis w sitemap. Karty tylko dla dostępnych kursów.
