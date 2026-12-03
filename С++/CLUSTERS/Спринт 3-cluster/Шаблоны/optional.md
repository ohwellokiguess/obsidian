---
tags:
  - Спринт-3-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 3-cluster/Шаблоны|Шаблоны]]"
generation: 2
---
Optional is a type template, it is used if there is a possibility of returning nothing
## *optional* in action
```c
#include <optional>

template<typename T>
std::optional<Point<T>> FindByX(std::vector<Point<T>> points, T value_x) {
    for (auto point : points) {
        if (point.x == value_x) {
            return point;
        }
    }
    // Если точка не найдена, возвращаем пустой optional.
    return std::nullopt; 
}

int main() {
    auto p_1 = Point<int>{1, 2};
    auto p_2 = Point<int>{3, 4};
    auto found_p = FindByX(std::vector{p_1, p_2}, 3);
    
    // Проверяем, есть ли значение.
    if (found_p) {
        // Записываем значение в переменную.
        Point<int> point = *found_p;
        std::cout << point.x << ", "s << point.y; // 3, 4.
    } else {
        std::cout << "Значение не найдено"s;
    }
}
```
There is a chance that function FindByX returns nothing, so in its declaration we put *optional* before returning type so we can return **nothingness**, a.k.a. **nullopt**

To wright something from *optional* we put asterisk before its variable

If optional represents a class of some kind you can refer to its fields like this          **optvar -> var**

You can return *nullopt* if incorrect index was given to a function, e.g. going beyond the scope of vecotor

## Overload casting from *option* to bool
```c
if (found_p) { 
    std::cout << found_p->x << ", "s << found_p->y;
    } else {
        std::cout << "Значение не найдено"s;
    }
}
```

## << overload for optional
```c
template<typename T>
std::ostream& operator<< (std::ostream &os, const std::optional<T> &opt) {

using namespace std::literals;

if (opt.has_value()) {
	return os << opt.value();
}

return os << "Значение не задано"s;
```

## >> overload for optional
```c
template<typename T>

std::istream& operator >> (std::istream& is, std::optional<T>& opt) {

T a;

if (is >> a) {
	opt = a;
	return is;
}

opt = std::nullopt;
is.clear();
return is;
```