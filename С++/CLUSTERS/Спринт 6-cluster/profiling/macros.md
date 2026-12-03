---
tags:
  - Спринт-6-cluster
parent: "[[CLUSTERS/Спринт 6-cluster/profiling|profiling]]"
generation: 2
---
```c
#define LOG_DURATION(x) LogDuration UNIQUE_VAR_NAME_PROFILE(x)
```

```c
// объединение
#define CONCAT(X, Y) X ## Y

// дублирование предыдущей строки
#define CONCAT_INTERNAL(X, Y) CONCAT(X, Y) 

// profile_name_ + строка кода в которой сидит макрос
#define UNIQUE_VAR_NAME CONCAT_INTERNAL(profile_name_, __LINE__) 

// замена LogDuration + имя переменной
#define LOG_DURATION(x) LogDuration UNIQUE_VAR_NAME(x)
```