#pragma once

#include "calculator.h"

#include <iostream>

class CalculatorUI {
public:
    CalculatorUI(Calculator& calc, std::ostream& out, std::ostream& err);
    
    bool Parse(std::istream& input) const;

private:
    bool ReadNumber(std::istream& input, Number& result) const;
    
private:
    Calculator& calc_;
    std::ostream& out_;
    std::ostream& err_;
};