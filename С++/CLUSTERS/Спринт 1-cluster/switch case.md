---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster|Спринт 1-cluster]]"
generation: 1
---
использует переменные целочисленного типв

```c
switch (n) {
    case 0:
        std::cout << "Введён ноль" << std::endl;
        break;
    case 1:
        std::cout << "Введена единица" << std::endl;
        break;
    case 2:
        std::cout << "Введено число два" << std::endl;
        break;
    default:
        std::cout << "Введено какое-то другое число" << std::endl;
        break;
}
```

```c
switch(ch) {
    case 'a': case 'o': case 'u':
    case 'i': case 'e': case 'y':
        std::cout << "Гласная" << std::endl;
        break;
    default:
        std::cout << "Не гласная" << std::endl;
}
```