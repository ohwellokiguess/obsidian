---
tags:
  - Спринт-5-cluster
parent: "[[CLUSTERS/Спринт 5-cluster|Спринт 5-cluster]]"
generation: 1
---
```c
#include <gtest/gtest.h> // Подключаем библиотеку.
#include "rational.h"    // Подключаем файл с определением Rational.

// Объявление тестового класса RationalTest.
class RationalTest : public ::testing::Test {};

// Тест для конструктора.
TEST(RationalTest, ConstructorTest) {
    Rational r = Rational(3, 4);
    EXPECT_EQ(r.GetNumerator(), 3);
    EXPECT_EQ(r.GetDenominator(), 4);
}

// Тест для сложения.
TEST(RationalTest, AdditionTest) {
    Rational r = Rational(1, 5) + Rational(2, 5);
    EXPECT_EQ(r.GetNumerator(), 3);
    EXPECT_EQ(r.GetDenominator(), 5);
}

// Главная функция для запуска тестов.
int main(int argc, char **argv) {
    ::testing::InitGoogleTest(&argc, argv);
    return RUN_ALL_TESTS();
}
```
- `EXPECT_EQ(actual_value, true_value)`: проверяет равенство двух значений. Если они не равны, тест не проходит.
- `EXPECT_NE(actual_value, true_value)`: проверяет, что два значения не равны.
- `EXPECT_LT(value_1, value_2)`: проверяет, что `value_1` меньше `value_2`.
- `EXPECT_GT(value_1, value_2)`: проверяет, что `value_1` больше `value_2`.
- `EXPECT_TRUE(condition)`: проверяет, что условие истинно.
- `EXPECT_FALSE(condition)`: проверяет, что условие ложно.
    

Префикс `EXPECT_` можно заменить на `ASSERT_`. В первом случае при падении теста программа продолжит выполнение, во втором — завершится с ошибкой.

После завершения тестирования Google Test выводит в консоль отчёт, показывающий, что все тесты успешно пройдены. Если какой-либо тест не проходит, отчёт включает в себя информацию о месте и причине сбоя, что значительно облегчает отладку.

### Praktikum test
```c
#include "practicum_tests.h"
#include "file_with_code_to_test.h" // Подключение кода, который будет тестироваться.

PRAC_TEST(TestName) {
    PracCheck(<условие для проверки>, <комментарий>);
}
```