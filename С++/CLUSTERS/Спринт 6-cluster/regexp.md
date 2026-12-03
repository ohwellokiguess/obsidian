---
tags:
  - Спринт-6-cluster
parent: "[[CLUSTERS/Спринт 6-cluster|Спринт 6-cluster]]"
generation: 1
---
```c
#include <iostream>
#include <regex>

using namespace std;

void PrintFloatInfo(const std::string& text) {
    static regex num_reg("\\s*([+-]?[0-9]+)\\.([0-9]*)(e[+-]?[0-9]+)?\\s*");
    smatch m;

    if (!regex_match(text, m, num_reg)) {
        cout << text << " - не число с плавающей точкой"s << endl;
    } else {
        cout << text << " - число с целой частью "s << m[1]
                     << ", дробной частью "s << m[2] << endl;
    }
}

int main() {
    PrintFloatInfo("aaabbb"s);
    PrintFloatInfo("3.1415926535"s);
    PrintFloatInfo("  123.\t"s);
    PrintFloatInfo("1.2.3"s);
    PrintFloatInfo("10.5a"s);
    PrintFloatInfo("10.5e+05"s);
}
```
```c
aaabbb - не число с плавающей точкой
3.1415926535 - число с целой частью 3, дробной частью 1415926535
  123.     - число с целой частью 123, дробной частью 
1.2.3 - не число с плавающей точкой
10.5a - не число с плавающей точкой
10.5e+05 - число с целой частью 10, дробной частью 5
```