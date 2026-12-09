---
title: "C++ Traps That Caught Me Off Guard — A Beginner's Log"
date: 2026-07-23
summary: Learning C++ has been a journey full of traps. Here are three classic ones I hit — new[] with delete, cin + getline eating input, and copy constructor vs copy assignment.
tags: C++, Learning
emoji: 🎣
accent: coral
---

> Learning C++ has been a journey full of traps. Here are three I hit — hope they save you some debugging time.

## 🎣 Trap 1: `new[]` + `delete` (instead of `delete[]`)

### Wrong Code

```cpp
int* a = new int[3];
// delete a; ❌ --> undefined behavior
```

```cpp
class MyClass {
public:
    ~MyClass() {
        std::cout << "delete successfully" << std::endl;
    }
};

int main() {
    MyClass* mc = new MyClass[2];
    // delete mc; ❌ -> only outputs one "delete successfully"
}
```

### What Happens

```text
stack            heap
--------        ------
|  a  -|--->   |__1__|
--------       |--2--|
               |--3--|
```

The C++ standard clearly states that this is **undefined behavior**. `new[]` + `delete` only calls the destructor once, while `delete[]` calls it for every element in the array. Using `delete` instead of `delete[]` causes resource leaks for the remaining elements.

### How to Fix

```cpp
int* a = new int[3];
delete[] a; // ✔
```

---

## 🎣 Trap 2: `cin` + `getline` eating your input

### Wrong Code

```cpp
int age;
std::string name;

std::cout << "Enter age: ";
std::cin >> age;

std::cout << "Enter name: ";
std::getline(std::cin, name); // ❌ name ends up empty!
```

### Why

`cin >>` reads the value you type but leaves the newline character (`\n`) in the input buffer. `getline` stops reading when it encounters `\n`, so it grabs that leftover newline immediately and returns an empty string.

### How to Fix

```cpp
std::cin >> age;
std::cin.ignore(); // 👈 Eat the leftover newline
std::getline(std::cin, name);
```

---

## 🎣 Trap 3: Copy constructor vs copy assignment

```cpp
// Copy constructor: creating a new object from an existing one
FixArray fa(10, "example");
FixArray fb = fa;    // 👈 copy constructor called

// Copy assignment: assigning to an already-existing object
FixArray fc(5, "other");
fc = fa;             // 👈 copy assignment called
```

The key difference: **copy constructor builds something from nothing; copy assignment replaces something that already exists.**

> These are three traps I hit while learning C++. If you're a beginner too, I hope this saves you some debugging time!
