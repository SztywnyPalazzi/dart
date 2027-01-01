# Licznik do darta

Licznik punktów do darta na telefon i komputer. Trafienia zaznaczasz na narysowanej tarczy, a aplikacja liczy punkty, pilnuje kolejki i zapisuje wyniki. Po zainstalowaniu działa też bez internetu.

**Otwórz aplikację: https://sztywnypalazzi.github.io/dart/**

## Warianty gry

| Wariant | Na czym polega |
| --- | --- |
| X01 | Od 101, 301, 501 lub 701 punktów dokładnie do zera, z podwójnym albo dowolnym zakończeniem |
| Krykiet | Zamykanie pól 15–20 i środka oraz zdobywanie na nich punktów |
| Zegar | Wszystkie pola po kolei: 1, 2, 3, 4… albo 20, 1, 18, 4… albo 20, 5, 12, 9…, na koniec środek |
| Shanghai | Siedem rund, w każdej punktuje tylko jedno pole |
| Na punkty | Najwyższa suma po 5, 8, 10 lub 15 rundach |
| Killer | Każdy ma swoje pole i trzy życia, wygrywa ostatni w grze |

## Możliwości

- Od 1 do 8 graczy i mecze do 1, 2, 3 lub 5 wygranych legów.
- Boty na pięciu poziomach trudności albo z własną średnią od 10 do 120.
- Podpowiedzi zakończeń w X01 i podświetlanie pól, w które warto celować.
- Cofanie rzutów.
- Historia meczów. Każdy mecz można otworzyć i zobaczyć jego przebieg tura po turze oraz statystyki graczy z tego meczu.
- Statystyki każdego gracza: wygrane, średnia, najlepsza tura, celność i tarcza, na której kolor pokazuje najczęściej trafiane pola. Można je zawęzić do jednej gry.
- Dźwięki i wibracje, które można osobno wyłączyć w ustawieniach (zębatka u góry).

Pierścienie podwójne i potrójne są celowo szersze niż na prawdziwej tarczy, żeby łatwiej było trafić w nie palcem.

## Instalacja na Androidzie

1. Otwórz [stronę aplikacji](https://sztywnypalazzi.github.io/dart/) w Chrome.
2. Wybierz menu ⋮, potem „Dodaj do ekranu głównego” i „Zainstaluj”.
3. Uruchom aplikację raz z internetem. Potem działa także offline.

## Aktualizacje

Zainstalowana aplikacja aktualizuje się sama. Przy uruchomieniu z internetem pobiera w tle nową wersję, a pokazuje ją przy następnym uruchomieniu. Zapisana gra i historia zostają.

## Dane

Imiona, wyniki i ustawienia są zapisywane tylko w przeglądarce na danym urządzeniu. Wyczyszczenie danych przeglądarki je usuwa.

## Pliki

| Plik | Do czego służy |
| --- | --- |
| `index.html` | Cała aplikacja: wygląd, zasady gry i boty |
| `sw.js` | Działanie bez internetu i aktualizacje |
| `manifest.webmanifest` | Nazwa, kolory i ikony zainstalowanej aplikacji |
| `icon-*.png` | Ikony |

Projekt nie wymaga budowania ani dodatkowych bibliotek. Aby uruchomić go u siebie, udostępnij folder przez dowolny lokalny serwer WWW i otwórz `index.html`.
