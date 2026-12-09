---
title: Notes from Hong Kong: Why Learning C++ and Linux Makes You a Better AI Builder
date: 2026-11-18
summary: Everyone is shipping high-level wrappers at warp speed, yet digging into C++ memory layouts, Linux syscalls, and inference fundamentals is the best unfair advantage I've found as a CS undergrad.
tags: C++, Linux, Systems
emoji: 🐧
accent: sage
---

It's tempting in 2026 to live entirely inside high-level frameworks and API calls. You can wire up a full-stack AI app in a weekend without ever thinking about a page fault, a file descriptor, or cache locality.

Still, every week I carve out quiet hours in Hong Kong to work through **`Linux-system-lab`** and **`North-star-of-CS`** — writing small C++ programs, inspecting `/proc`, and tracing syscalls.

## What Changes When You Understand the Metal

When you actually write an `epoll` loop or debug a dangling pointer by hand, high-level abstractions stop feeling like magic boxes:

```cpp
// Even a tiny RAII wrapper teaches you to think clearly about ownership
class FileDescriptor {
  int fd_{-1};
public:
  explicit FileDescriptor(int fd) : fd_(fd) {}
  ~FileDescriptor() { if (fd_ >= 0) ::close(fd_); }
  FileDescriptor(const FileDescriptor&) = delete;
  FileDescriptor& operator=(const FileDescriptor&) = delete;
};
```

Three practical payoffs I've noticed immediately:

1. **Faster backend debugging** — when a FastAPI worker stalls under concurrent image-generation requests, understanding event loops, sockets, and OS limits saves hours.
2. **Better intuition for inference optimization** — quantized weights, KV-cache memory pressure, and batching make total sense once you respect memory bandwidth.
3. **Calm confidence** — frameworks churn every 18 months; Linux and C++ fundamentals compound for decades.

You can follow my ongoing notes on [GitHub](https://github.com/elysianx138) or [dev.to](https://dev.to/elysianx138/).
