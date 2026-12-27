🔹 Core Go Language & Runtime

Go has no exceptions — how do you design error handling in a large system? When would you use errors.Join or errors.Is/As?

What’s the difference between a value receiver and a pointer receiver? When would you choose one over the other?

Explain how goroutine scheduling works in Go. How does the Go scheduler differ from OS threads?

How does Go’s memory model handle visibility and synchronization? What guarantees do sync/atomic operations provide?

What are defer, panic, and recover used for? When is it appropriate (or inappropriate) to use them?

🔹 Concurrency & Channels

Describe the difference between unbuffered and buffered channels. When would you use each?

What happens if you close a channel? How does a receiver behave? What about a sender?

Can you explain context.Context? How would you propagate cancellation across goroutines?

How would you design a worker pool in Go? What patterns do you typically use to avoid goroutine leaks?

What are some common concurrency pitfalls in Go, and how do you detect and avoid them?

🔹 Standard Library & Tooling

How do you handle HTTP request lifecycle with net/http? What’s the role of http.Handler, ServeMux, and middleware?

What’s the difference between json.Marshal vs json.Encoder? When is one more efficient?

How do you implement graceful shutdown of a server using Go’s standard library?

Which Go tools do you use for profiling, tracing, and debugging? (pprof, trace, delve, etc.)

What’s your approach to dependency management with Go modules? How do you handle versioning in a large codebase?

🔹 System & Database Integration

How would you implement connection pooling in Go for a database? What are the caveats with database/sql?

What’s your approach to handling long-lived connections (WebSockets, gRPC streams) in Go?

How do you efficiently handle large file uploads/downloads with Go’s I/O primitives?

Can you explain the difference between sync.Mutex, sync.RWMutex, and sync.Once?

How do you ensure high-throughput, low-latency communication in Go services?

🔹 Design & Architecture

Go doesn’t have generics until recently — how would you design reusable components without them?

How do you structure a large Go project (modules, packages, internal vs external APIs)?

Can you describe how you would implement circuit breaker / retry / rate limiting in a Go microservice?

What’s your approach to designing observability (metrics, logging, tracing) in Go applications?

If you had to build a distributed job scheduler in Go, how would you approach concurrency, persistence, and fault tolerance?

🔹 Advanced & Opinionated

What’s your view on Go’s lack of exceptions and generics (before 1.18)? How has it influenced your design patterns?

How do you handle zero-copy optimizations in Go for performance-critical code?

What are the trade-offs between using goroutines + channels vs goroutines + sync primitives?

Have you dealt with Go runtime tuning (e.g., GOMAXPROCS, GC tuning)? What impact did it have?

How do you balance idiomatic Go vs introducing abstractions/patterns from other languages (e.g., OOP inheritance, functional programming)?
