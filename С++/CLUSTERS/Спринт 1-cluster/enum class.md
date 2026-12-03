---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster|Спринт 1-cluster]]"
generation: 1
---
```c
int main() {
    enum class Finger {
        Thumb,
        Index,
        Middle,
        Ring,
        Pinky
    };

    // Воспользуемся квадроточием, чтобы записать
    // в переменную значение типа Finger.
    Finger some_finger = Finger::Pinky;
}
```

```c
enum class Month {
    Jan,
    Feb,
    Mar,
    Apr,
    May,
    Jun,
    Jul,
    Aug,
    Sep,
    Oct,
    Nov,
    Dec
};

int n = 4;
Month m = static_cast<Month>(n); - m = May

int k = static_cast<int>(Month::Jan); - k = 0
```

### Явное задание нумерации
```c
enum class Day {
    Mon = 1,
    Tue = 2,
    Wed = 3,
}
```

```c
enum class Day {
    Mon = 1,
    Tue,    // static_cast<int>(Day::Tue) == 2.
    Wed,    // static_cast<int>(Day::Wed) == 3.
}
```

### switch case enum
```c
enum class Weekday { Mon = 1, Tue, Wed, Thu, Fri, Sat, Sun };

int day_number;
std::cout << "Введите номер дня:" << std::endl;
std::cin >> day_number;
Weekday week_day = static_cast<Weekday>(day_number);

switch (week_day) {
    case Weekday::Mon:
    case Weekday::Tue:
    case Weekday::Wed:
    case Weekday::Thu:
    case Weekday::Fri:
        std::cout << "Будний день" << std::endl;
        break;
    case Weekday::Sat:
    case Weekday::Sun:
        std::cout << "Выходной день" << std::endl;
        break;
    default:
        std::cout << "Введён некорректный день" << std::endl;
        break;
}
```