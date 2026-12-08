---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 2
---
### tolower toupper
 возвращает **int**, поэтому надо приводить обратно в **char** 
 
 сигнатура
 ```c
 int tolower(int ch);
 
 char a = 'A';
 char b = static_cast<char>(std::tolower(a));
 
 // a = A
 // b = a
 ```

### isalpha isdigit
```c
bool isalpha(char ch);
bool isdigit(char ch);

std::isalpha(char) - returns true if char is letter
std::isdigit(char) - returns true if char is digit
```