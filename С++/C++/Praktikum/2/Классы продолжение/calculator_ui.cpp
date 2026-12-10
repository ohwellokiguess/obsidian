#include "calculator_ui.h"

const std::string ERR_MEMORY = "Error: Memory is empty";
const std::string ERR_TOKEN = "Error: Unknown token ";
const std::string ERR_NUMBER = "Error: Numeric operand expected";

CalculatorUI::CalculatorUI(Calculator& calc, std::ostream& out, std::ostream& err) :
    calc_{calc},
    out_{out},
    err_{err}
{}

bool CalculatorUI::Parse(std::istream& input) const {
    Number operand;
    if (!ReadNumber(input, operand)) {
        return false;
    }
    calc_.Set(operand);

    std::string token;

    while(input >> token) {
        Number lhs;
        if (token == "+") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Add(lhs);

        } else if (token == "-") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Sub(lhs);

        } else if (token == "*") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Mul(lhs);

        } else if (token == "/") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Div(lhs);

        } else if (token == "**") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Pow(lhs);

        } else if (token == "s") {
            calc_.Save();

        } else if (token == "l") {
            if (!calc_.HasMem()) {
                err_ << ERR_MEMORY << std::endl;
                break;
            }
            calc_.Load();

        } else if (token == "=") {
            out_ << calc_.GetNumberRepr() << std::endl;

        } else if (token == "c") {
            calc_.Set(0);

        } else if (token == "n") {
            calc_.Set(-calc_.GetNumber());

        } else if (token == ":") {
            if (!ReadNumber(input, lhs)) {
                break;
            }
            calc_.Set(lhs);

        } else if (token == "q") {
            return true;

        } else {
            err_ << ERR_TOKEN << token << std::endl;
            break;
        }
    }

    return !input.fail();
}

bool CalculatorUI::ReadNumber(std::istream& input, Number& result) const {
    if (!(input >> result)) {
        err_ << ERR_NUMBER << std::endl;
        return false;
    }
    return true;
}