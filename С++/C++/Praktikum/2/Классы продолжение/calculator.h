#pragma once
#include <string>

using Number = double;

// Класс калькулятора
class Calculator {

public:



    void Set(Number n);
    Number GetNumber() const;
    std::string GetNumberRepr() const;

    void Add(Number n);
    void Sub(Number n);
    void Div(Number n);
    void Mul(Number n);
    void Pow(Number n);

    void Save();
    void Load();
    bool HasMem() const;

private:

    Number n_ = 0;
    Number memory_ = 0;
    bool has_mem_ = false;
};