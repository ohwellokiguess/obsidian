---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster|Спринт 1-cluster]]"
generation: 1
---
### tolower toupper
 возвращает **int**, поэтому надо приводить обратно в **char** 
 
 сигнатура
 ```c
 int tolower(int ch);
 ```

### isalpha isdigit
```c
bool isalpha(char ch);
bool isdigit(char ch);

std::isalpha(char) - returns true if char is letter
std::isdigit(char) - returns true if char is digit
```