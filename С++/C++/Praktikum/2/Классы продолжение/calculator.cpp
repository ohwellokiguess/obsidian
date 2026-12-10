#include "calculator.h"
#include <cmath>

void Calculator::Set(Number n) {
    n_ = n;
}

Number Calculator::GetNumber() const {
    return n_;
}

std::string Calculator::GetNumberRepr() const {
    return std::to_string(n_);
}

void Calculator::Add(Number n) {
    n_ += n;
}

void Calculator::Sub(Number n) {
    n_ -= n;
}

void Calculator::Div(Number n) {
    n_ /= n;
}

void Calculator::Mul(Number n) {
    n_ *= n;
}

void Calculator::Pow(Number n) {
    n_ = std::pow(n_, n);
}

void Calculator::Save() {
    memory_ = n_;
    has_mem_ = true;
}

void Calculator::Load() {
    if (!has_mem_) {
        return;
    }
    n_ = memory_;
}

bool Calculator::HasMem() const {
    return has_mem_;
}