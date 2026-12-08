# Gonzo Exotics — raport przebudowy biblioteki i newslettera

Stan na 8 grudnia 2026 r. Wdrożenie podstawowe: commit `9a2d8cfcf732060f04cbf22b61b8d2ef2772b440`. Końcowa poprawka dwóch starszych stron: commit podany w historii Git.

## Strona

- Rozdzielono darmowe materiały i książki na katalogi PL: `/darmowa-biblioteka/`, `/ksiazki/` oraz EN: `/english/resources/`, `/english/books/`. Dodano nawigację, metadane i wpisy sitemap.
- Biblioteki zawierają istniejącą polską paczkę ZIP z mini-poradnikiem Corallus caninus i dziennikiem oraz istniejącą angielską checklistę PDF. Katalog książek prowadzi do dotychczasowych stron sprzedażowych; ceny i linki 1koszyk/Payhip nie zostały zmienione.
- Pobieranie otwiera okno z dobrowolnym zapisem i osobnym linkiem „Pobierz bez zapisu”. Pobranie nie wymaga potwierdzenia e-mail. Formularze mają wymagane pole adresu i niezaznaczoną zgodę.
- Starsze `/ebooki.html` i `/english/free/` zachowują własne adresy i treść. Ich przyciski pobierania kierują do odpowiednich bibliotek; bezpośrednie adresy istniejących plików nadal działają.

## Kit

- Panel Billing wskazuje plan **Free**, limit 10 000 subskrybentów, **0 USD/miesiąc** i 0 aktywnych odbiorców. Nie widać aktywnego płatnego planu ani próby. Przejście do płatnych sekwencji i automatyzacji wyświetla ofertę aktualizacji, której nie aktywowano.
- Formularze PL `10292087` i EN `10292097` były rzeczywiście testowane na adresie właściciela. Wcześniejszy test wykazał przypisanie odpowiednich tagów i wiadomości potwierdzających. Obecnie adres testowy ma status **Unsubscribed** (wypisany 8 grudnia), 0 aktywnych subskrybentów, bez bieżących tagów i segmentów. Nie należy opisywać go jako obecnie potwierdzonego odbiorcy.
- W Broadcasts są dwa szkice PL i EN, bez odbiorców i bez zaplanowanej wysyłki. Nie wysłano kampanii marketingowej. Szablony wiadomości PL i EN przygotowano do ręcznego uzupełniania.
- Własna domena nadawcza nie jest skonfigurowana: właściciel nie ma skrzynki w domenie `gonzoexotics.pl`. Kit używa adresu Gmail z własnym mechanizmem wysyłkowym; może to obniżać dostarczalność.

## Testy i rozbudowa

- Na publicznej stronie biblioteki PL i EN oraz oba pliki ZIP/PDF odpowiadają kodem HTTP 200. Wcześniejszy test przeglądarkowy potwierdził okno zapisu, pobieranie ZIP bez zapisu oraz widoki 390 i 1440 px bez błędów układu. Końcowa kontrola nie ponawiała wysyłania formularzy na wypisany adres.
- Nową darmową pozycję dodaje się do `assets/data/free-resources.json`, a następnie uruchamia `node scripts/build-free-resources.cjs`. Generator umieszcza kartę w obu bibliotekach z atrybutem `data-resource-download`. Ten sam skrypt okna i istniejące formularze Kit obsługują każdy taki przycisk. Nowych formularzy Kit nie trzeba tworzyć. Przed publikacją należy sprawdzić ścieżki pliku i okładki oraz opisy obu języków.
- Instrukcja obsługi właściciela: `work/INSTRUKCJA-NEWSLETTER.md`. Polityki prywatności PL i EN uwzględniają newsletter Kit. Pełna ocena prawna pozostaje poza zakresem testów technicznych.
