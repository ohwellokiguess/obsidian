---
tags:
  - Спринт-5-cluster
parent: "[[CLUSTERS/Спринт 5-cluster|Спринт 5-cluster]]"
generation: 1
---
### .pro
```c
...
CONVERTER_PATH = ../Converter

INCLUDEPATH += $$CONVERTER_PATH

SOURCES +=  tst_testconverter.cpp \
    $$CONVERTER_PATH//mainwindow.cpp

HEADERS +=  \
    $$CONVERTER_PATH//mainwindow.h
    
FORMS += \
    $$CONVERTER_PATH//mainwindow.ui
```

### .cpp
```c
#include <QCoreApplication>
#include <QtTest>

#include <mainwindow.h> // Заголовочный файл из Converter.

#include <QCoreApplication>
#include <QtTest>

// Главный класс для тестирования, наследуется от QObject.
class TestConverter : public QObject
{
    Q_OBJECT

public:
    TestConverter();
    ~TestConverter();

// Список тестовых функций.
private slots:
    void initTestCase();
    void cleanupTestCase();
    void test_case1();
};
...
// Генерация функции main.
QTEST_MAIN(TestConverter) 

#include "tst_testconverter.moc"

```

### test function
```c
double MainWindow::ConvertToMiles(double km) {
    return km * 0.621371;
}
```
```c
void TestConverter::TestKmToMiles() {
    auto converter = MainWindow();

    QCOMPARE(converter.ConvertToMiles(0), 0);
    QCOMPARE(converter.ConvertToMiles(0.1), 0.0621371);
    QCOMPARE(converter.ConvertToMiles(10),  6.213712);
}
```
- `QVERIFY` — используется для проверки условия.
- `QVERIFY2` — аналогичен `QVERIFY`, но позволяет добавить дополнительное сообщение, которое выводится в случае провала теста.
- `QFAIL` — вызывает ошибку теста с указанным сообщением, независимо от каких-либо условий. Используется для случаев, когда нужно специально пометить тест как неудавшийся.

### interface
