package main

import (
	"database/sql"
	"errors"
	"fmt"
	"log"
	"sync/atomic"
)

func main() {
	// var hello chan int
	// Create slices to store the questions and answers
	var questions []string
	var answers []string

	// ===================================================================
	// 🔹 CORE GO LANGUAGE & RUNTIME
	// ===================================================================

	questions = append(questions, "Go has no exceptions — how do you design error handling in a large system? When would you use errors.Join or errors.Is/As?")
	answers = append(answers, `I design error handling around explicit error returns and structured error types. 
I use custom error types for domain-specific errors, errors.Join for collecting multiple 
errors, and errors.Is/As for type checking and unwrapping. This makes error flows visible 
in the code and forces proper handling.`)

	questions = append(questions, "What's the difference between a value receiver and a pointer receiver? When would you choose one over the other?")
	answers = append(answers, `Value receivers work on copies, pointer receivers on originals. Use value receivers 
for small immutable operations. Use pointer receivers when you need to modify state, avoid 
copying large structs, or maintain consistency across methods.`)

	questions = append(questions, "Explain how goroutine scheduling works in Go. How does the Go scheduler differ from OS threads?")
	answers = append(answers, `Go uses an M:N scheduler - many goroutines on few OS threads. It has a work-stealing 
algorithm with per-processor run queues. Goroutines are cooperatively scheduled with preemption 
at function calls. This is much lighter than OS threads - goroutines start with 2KB stacks vs 
8MB thread stacks.`)

	questions = append(questions, "How does Go's memory model handle visibility and synchronization? What guarantees do sync/atomic operations provide?")
	answers = append(answers, `Go's memory model defines happens-before relationships. Without synchronization, 
there are no guarantees about visibility. sync/atomic operations provide sequential consistency - 
they're globally ordered. Mutexes, channels, and other sync primitives create happens-before 
edges ensuring proper visibility.`)

	questions = append(questions, "What are defer, panic, and recover used for? When is it appropriate (or inappropriate) to use them?")
	answers = append(answers, `defer is for cleanup that must happen regardless of how function exits. panic/recover
are for truly exceptional situations like impossible states. Don't use panic for normal error
conditions - that breaks Go's explicit error handling philosophy. recover only works in deferred
functions.`)

	questions = append(questions, "Explain Go's interface system. How do empty interfaces compare to any? What about interface{} vs any?")
	answers = append(answers, `Interfaces define behavior contracts - types implicitly satisfy interfaces by implementing
methods. Empty interface (interface{}) accepts any type - it's an alias for 'any' since Go 1.18.
Use concrete types when possible. Use any for truly generic code. Type assert or switch to access
underlying values. Interfaces enable polymorphism and testability through dependency injection.`)

	questions = append(questions, "How do slices work internally? Explain capacity, length, and the implications of append operations.")
	answers = append(answers, `Slices are descriptors with pointer to underlying array, length, and capacity. append() adds
elements; if len exceeds cap, Go allocates new array (typically 2x size), copies data. This can
cause unexpected behavior with shared backing arrays. Pre-allocate with make([]T, 0, capacity)
when size is known. Slicing doesn't copy data but shares backing array - mutations can affect
multiple slices. Use copy() for independent slices.`)

	questions = append(questions, "Explain type embedding and method promotion in Go. How is this different from inheritance?")
	answers = append(answers, `Embedding composes types - embedded type's methods/fields are promoted to outer type. This
is composition, not inheritance - no type hierarchy. Promoted methods receive embedded type as
receiver. Explicit field access possible via type name. Enables interface satisfaction through
embedding. Prefer composition over complex type hierarchies. Can embed interfaces for contract
extension. No method overriding - embedding type can shadow methods.`)

	questions = append(questions, "What are method sets in Go and how do they affect interface satisfaction?")
	answers = append(answers, `Method set is all methods available on a type. Value receivers: both T and *T have the method.
Pointer receivers: only *T has the method. For interface satisfaction: *T satisfies more interfaces
than T if there are pointer receiver methods. This affects: storing in interfaces, receiving as
parameters. Rule: use pointer receivers when you need to modify state or for consistency when some
methods need pointers.`)

	// ===================================================================
	// 🔹 CONCURRENCY & CHANNELS
	// ===================================================================

	questions = append(questions, "Describe the difference between unbuffered and buffered channels. When would you use each?")
	answers = append(answers, `Unbuffered channels are synchronous - sender blocks until receiver is ready. 
Buffered channels are asynchronous until full. Use unbuffered for synchronization points 
and handoffs. Use buffered for producer-consumer patterns and to prevent goroutine blocking 
when you know the capacity.`)

	questions = append(questions, "What happens if you close a channel? How does a receiver behave? What about a sender?")
	answers = append(answers, `Closing a channel signals no more values will be sent. Receivers can still read 
buffered data and get zero value + false for empty closed channels. Sending to closed 
channels panics. Use range loops for clean iteration until closure.`)

	questions = append(questions, "Can you explain context.Context? How would you propagate cancellation across goroutines?")
	answers = append(answers, `Context carries deadlines, cancellation signals, and request-scoped values across 
API boundaries. When cancelled, ctx.Done() channel closes, signaling all listening goroutines. 
Use select statements to check for cancellation. Always pass context as first parameter and 
respect cancellation.`)

	questions = append(questions, "How would you design a worker pool in Go? What patterns do you typically use to avoid goroutine leaks?")
	answers = append(answers, `I design worker pools with job and result channels, context for cancellation, and
WaitGroup for coordination. Prevent leaks by: closing channels to signal completion, using
context for cancellation, ensuring all goroutines have exit paths, and waiting for completion
before cleanup.`)

	questions = append(questions, "What are some common concurrency pitfalls in Go, and how do you detect and avoid them?")
	answers = append(answers, `Common pitfalls: race conditions on shared state, goroutine leaks from blocked
operations, deadlocks from lock ordering. Detect with go run -race, pprof for goroutine
dumps. Avoid by: using atomic operations, protecting shared state with mutexes, ensuring
goroutines have exit conditions, using context for cancellation.`)

	questions = append(questions, "Explain select statement patterns in Go. When would you use default case? What about priority selection?")
	answers = append(answers, `select chooses from multiple channel operations, blocking until one is ready. default case
makes select non-blocking - useful for polling. For priority: check high-priority channels first
in nested selects or use separate goroutines. Common patterns: timeout with time.After,
cancellation with ctx.Done(), combining multiple inputs. Select is random when multiple cases
ready - this prevents starvation but can be surprising. Use for multiplexing channel operations.`)

	questions = append(questions, "What are best practices for using context.Context values? What should and shouldn't go in context?")
	answers = append(answers, `Context values should be request-scoped: request IDs, auth tokens, trace IDs, user info.
Don't use for: optional parameters, configuration, dependency injection. Use typed keys (custom
types) to avoid collisions. Access via helper functions with type assertions. Keep minimal -
context isn't a general-purpose bag. Pass explicit parameters when possible. Context values are
thread-safe but should be immutable. Document what goes in context for your team.`)

	// ===================================================================
	// 🔹 STANDARD LIBRARY & TOOLING
	// ===================================================================

	questions = append(questions, "How do you handle HTTP request lifecycle with net/http? What's the role of http.Handler, ServeMux, and middleware?")
	answers = append(answers, `http.Handler is the core interface with ServeHTTP method. ServeMux routes requests 
to handlers based on patterns. Middleware wraps handlers to add cross-cutting concerns like 
logging, auth, CORS. Chain middleware by implementing Handler interface and calling next handler.`)

	questions = append(questions, "What's the difference between json.Marshal vs json.Encoder? When is one more efficient?")
	answers = append(answers, `json.Marshal creates the entire JSON in memory then returns bytes. json.Encoder 
streams directly to an io.Writer. Use Encoder for HTTP responses and large data - it's more 
memory efficient and faster for streaming. Use Marshal when you need the bytes in memory.`)

	questions = append(questions, "How do you implement graceful shutdown of a server using Go's standard library?")
	answers = append(answers, `Use server.Shutdown(ctx) with context timeout. Listen for OS signals (SIGINT, SIGTERM), 
start server in goroutine, block on signal channel, then call Shutdown. This completes existing 
requests within timeout before terminating. Handle both graceful and forced shutdown scenarios.`)

	questions = append(questions, "Which Go tools do you use for profiling, tracing, and debugging? (pprof, trace, delve, etc.)")
	answers = append(answers, `go tool pprof for CPU/memory profiling, go tool trace for execution tracing, 
delve (dlv) for debugging. Enable via import _ 'net/http/pprof' or programmatically. 
Commands: 'go tool pprof http://localhost:6060/debug/pprof/profile', 'go build -race' 
for race detection, 'go vet' for static analysis.`)

	questions = append(questions, "What's your approach to dependency management with Go modules? How do you handle versioning in a large codebase?")
	answers = append(answers, `Use go.mod for dependency declaration with semantic versioning. Pin indirect
dependencies in go.sum. Use 'go mod tidy' regularly. For large codebases: use replace
directives for local development, vendor directory for reproducible builds, separate
modules for independently versioned components, and consider tool dependencies in
separate go.mod files.`)

	questions = append(questions, "Explain table-driven tests in Go. What are the benefits and how do you structure them with subtests?")
	answers = append(answers, `Table-driven tests use slice of test cases with inputs and expected outputs. Benefits:
DRY (don't repeat yourself), easy to add cases, clear test matrix. Use t.Run() for subtests -
provides isolation, better error messages, can run specific cases. Structure: define struct with
test cases, iterate with range, use descriptive names. Subtests enable parallel testing with
t.Parallel(). Consider using testify for assertions but standard library is often sufficient.`)

	questions = append(questions, "How do you write benchmarks in Go? What metrics should you focus on and how do you avoid common pitfalls?")
	answers = append(answers, `Benchmarks use testing.B, run function b.N times. Metrics: ns/op (nanoseconds per operation),
B/op (bytes allocated), allocs/op (number of allocations). Run with 'go test -bench=. -benchmem'.
Pitfalls: compiler optimizations eliminating code, insufficient iteration counts, not resetting
timer after setup. Use b.ResetTimer() after setup, assign results to package-level var to prevent
optimization. Use benchstat for comparing results. Profile with pprof for deeper analysis.`)

	questions = append(questions, "What are build tags (build constraints) and when would you use them?")
	answers = append(answers, `Build tags control which files compile based on conditions. Use cases: platform-specific
code (_linux.go, _windows.go), feature flags, test helpers. Specify with //go:build comments. Can
combine with AND (&&) and OR (||). Also used for: conditional compilation of expensive features,
separating integration tests, CGO code. Standard library uses heavily for OS abstractions. Tags
like 'integration' for optional test suites. Always provide both tagged and untagged implementations
when possible.`)

	// ===================================================================
	// 🔹 SYSTEM & DATABASE INTEGRATION
	// ===================================================================

	questions = append(questions, "How would you implement connection pooling in Go for a database? What are the caveats with database/sql?")
	answers = append(answers, `database/sql has built-in connection pooling. Configure with SetMaxOpenConns, 
SetMaxIdleConns, SetConnMaxLifetime. Caveats: always use context, close rows/statements, 
handle sql.ErrNoRows, use prepared statements for repeated queries, be careful with 
transactions and their scope.`)

	questions = append(questions, "What's your approach to handling long-lived connections (WebSockets, gRPC streams) in Go?")
	answers = append(answers, `For long-lived connections, use context for cancellation, goroutines per connection 
with proper cleanup, connection managers for tracking, heartbeat/ping mechanisms, graceful 
shutdown handling, and buffered channels to prevent blocking. Always have timeout mechanisms 
and resource cleanup.`)

	questions = append(questions, "How do you efficiently handle large file uploads/downloads with Go's I/O primitives?")
	answers = append(answers, `Use io.Copy with buffers for streaming, http.MaxBytesReader for size limits, 
multipart parsing with memory limits, os.Create for destination files. For downloads: 
set proper headers, use http.ServeContent for range support, implement chunked streaming. 
Consider compression and checksum validation for integrity.`)

	questions = append(questions, "Can you explain the difference between sync.Mutex, sync.RWMutex, and sync.Once?")
	answers = append(answers, `sync.Mutex provides exclusive access - only one goroutine can hold it. sync.RWMutex
allows multiple readers OR one writer - more efficient for read-heavy workloads. sync.Once
ensures initialization happens exactly once, even with multiple goroutines. Use RWMutex for
read-heavy data, Mutex for simple exclusion, Once for singleton initialization.`)

	questions = append(questions, "How do you ensure high-throughput, low-latency communication in Go services?")
	answers = append(answers, `For high-throughput, low-latency: use buffered channels for batching, sync.Pool
for object reuse, avoid memory allocations in hot paths, use zero-copy techniques with
slices, implement connection pooling, use atomic operations over mutexes where possible,
profile with pprof to find bottlenecks, consider memory-mapped files for large data sets.`)

	questions = append(questions, "Explain how maps work in Go. Are they thread-safe? What are the performance characteristics?")
	answers = append(answers, `Maps are hash tables with average O(1) lookup/insert/delete. Not thread-safe - concurrent
reads ok but concurrent writes or read+write cause race. Use sync.Map for concurrent access or
protect with mutex. Maps grow dynamically but don't shrink. Use make(map[K]V, hint) to pre-allocate.
Delete doesn't free memory immediately. Zero value is nil - can't write to nil map. Iteration order
is randomized intentionally. For sorted keys, use separate slice.`)

	questions = append(questions, "What's the difference between string and []byte? When would you convert between them and what's the performance impact?")
	answers = append(answers, `Strings are immutable UTF-8 byte sequences. []byte is mutable. Converting creates a copy -
string(b) and []byte(s) allocate new memory. Performance impact: avoid conversions in loops or hot
paths. Use strings.Builder for string concatenation, bytes.Buffer for []byte operations. When
possible, work with []byte for I/O operations then convert once. Use unsafe package for zero-copy
conversion only when absolutely necessary and you understand implications.`)

	questions = append(questions, "Explain package initialization order and the init() function. What are best practices?")
	answers = append(answers, `Initialization order: imported packages first (depth-first), then package-level variables
(declaration order with dependency resolution), then init() functions (file order). Multiple init()
functions execute in file order. Best practices: keep init() minimal, avoid complex logic, don't
rely on order across packages, use for registration (like database drivers), prefer explicit
initialization when possible. init() can't be called directly or tested easily.`)

	// ===================================================================
	// 🔹 DESIGN & ARCHITECTURE
	// ===================================================================

	questions = append(questions, "Go doesn't have generics until recently — how would you design reusable components without them?")
	answers = append(answers, `Before generics, I used interfaces for common behavior, empty interface{} with 
type assertions for generic containers, and code generation for type-safe collections. 
Also composition over inheritance, and functional options patterns for flexibility.`)

	questions = append(questions, "How do you structure a large Go project (modules, packages, internal vs external APIs)?")
	answers = append(answers, `Structure by domain/feature in internal/, expose public APIs in pkg/, 
keep main applications in cmd/. Use internal/ to prevent external imports. 
Separate modules for independently versioned components. Keep packages focused 
and minimize dependencies between them.`)

	questions = append(questions, "Can you describe how you would implement circuit breaker / retry / rate limiting in a Go microservice?")
	answers = append(answers, `Circuit breaker prevents cascade failures by opening after threshold failures. 
Retry with exponential backoff handles transient failures. Rate limiting protects services 
using token bucket or sliding window. Combine all three for resilient microservices - 
circuit breaker for fast fail, retry for transient issues, rate limiting for load protection.`)

	questions = append(questions, "What's your approach to designing observability (metrics, logging, tracing) in Go applications?")
	answers = append(answers, `I design observability with three pillars: structured logging for debugging, 
metrics for monitoring system health, and distributed tracing for request flow. Use 
middleware to automatically capture HTTP metrics, context propagation for tracing, 
and consistent log formatting. Tools: Prometheus for metrics, Jaeger for tracing, 
structured logging with correlation IDs.`)

	questions = append(questions, "If you had to build a distributed job scheduler in Go, how would you approach concurrency, persistence, and fault tolerance?")
	answers = append(answers, `For distributed job scheduler: use leader election for single job dispatcher, 
persistent storage for job state, worker pools for concurrency, retry mechanisms with 
exponential backoff for fault tolerance. Implement job partitioning, health checks, 
graceful shutdown, and dead letter queues for failed jobs. Consider using etcd for 
coordination and PostgreSQL for persistence.`)

	// ===================================================================
	// 🔹 ADVANCED & OPINIONATED
	// ===================================================================

	questions = append(questions, "What's your view on Go's lack of exceptions and generics (before 1.18)? How has it influenced your design patterns?")
	answers = append(answers, `Go's explicit error handling makes error flows visible and forces proper handling. 
It prevents hidden control flow but requires more verbose code. The lack of generics (pre-1.18) 
led to interface-based design, which actually improved API design by focusing on behavior 
rather than data. It encouraged composition over inheritance and made code more readable, 
though sometimes at the cost of type safety.`)

	questions = append(questions, "How do you handle zero-copy optimizations in Go for performance-critical code?")
	answers = append(answers, `For zero-copy optimizations: use memory-mapped files for large file operations, 
slice references instead of copying data, io.ReaderFrom/WriterTo interfaces for direct 
transfers, unsafe package carefully for string/byte conversions, pre-allocate buffers 
with known capacity, and avoid string concatenation in loops.`)

	questions = append(questions, "What are the trade-offs between using goroutines + channels vs goroutines + sync primitives?")
	answers = append(answers, `Channels are better for message passing, producer-consumer patterns, and when 
you want to avoid shared state. They provide type safety and clear data flow. Sync 
primitives are better for protecting shared state, when you need fine-grained control, 
or for high-performance scenarios where channel overhead matters. Channels can be slower 
due to scheduling overhead, but provide better composability and safety.`)

	questions = append(questions, "Have you dealt with Go runtime tuning (e.g., GOMAXPROCS, GC tuning)? What impact did it have?")
	answers = append(answers, `I've tuned GOMAXPROCS based on workload - equal to cores for CPU-bound, higher 
for I/O-bound. GOGC tuning had significant impact: lowering it reduced latency but increased 
CPU usage. Memory ballast technique improved throughput for high-allocation services. 
GOMEMLIMIT in newer versions provides better container memory management than GOGC alone.`)

	questions = append(questions, "How do you balance idiomatic Go vs introducing abstractions/patterns from other languages?")
	answers = append(answers, `I prioritize idiomatic Go: explicit over implicit, composition over inheritance,
interfaces over classes. I avoid over-abstraction from OOP languages but selectively
adopt useful patterns like functional options, middleware chains, and dependency injection
through interfaces. The key is keeping code readable and maintainable while leveraging
Go's strengths - simplicity, explicit error handling, and interface composition.`)

	questions = append(questions, "What is reflection in Go and when should you use it? What are the performance implications?")
	answers = append(answers, `Reflection allows inspecting and manipulating types at runtime via reflect package. Use cases:
serialization (JSON/XML), ORM libraries, dependency injection, testing frameworks. Access with
reflect.TypeOf() and reflect.ValueOf(). Can read/modify unexported fields with some constraints.
Performance: reflection is slow (10-100x slower than direct access), allocates, prevents compiler
optimizations. Avoid in hot paths. Prefer interfaces and code generation. Use type switches when
you know possible types. Reflection is powerful but should be last resort.`)

	questions = append(questions, "How do generics in Go 1.18+ compare to interfaces? When should you use each?")
	answers = append(answers, `Generics provide compile-time type safety for algorithms and data structures, avoiding
type assertions and improving performance. Use for: collections, algorithms that work on multiple
types (min/max/sort), type-safe APIs. Interfaces provide runtime polymorphism for behavior
abstraction. Use for: dependency injection, plugin systems, behavior contracts. Generics solve
the type-safe container problem. Interfaces solve the abstraction problem. Often complementary:
generic types can require interface constraints. Prefer interfaces for behavior, generics for data.`)

	// Print out each question and answer
	for i, q := range questions {
		fmt.Printf("\n========================================\n")
		fmt.Printf("Question %d: %s\n", i+1, q)
		fmt.Printf("----------------------------------------\n")
		fmt.Printf("Answer: %s\n", answers[i])
	}

	fmt.Printf("\n========================================\n")
	fmt.Printf("Total Questions: %d\n", len(questions))
	fmt.Printf("========================================\n")

	// Run demo functions
	demonstrateErrorHandling()
	demonstrateReceivers()
}

// ===================================================================
// CODE EXAMPLES
// ===================================================================

// Example for error handling (Q1)
type ValidationError struct {
	Field string
	Value interface{}
	Msg   string
}

func (e ValidationError) Error() string {
	return fmt.Sprintf("validation failed for %s: %s", e.Field, e.Msg)
}

type DatabaseError struct {
	Query string
	Err   error
}

func (e DatabaseError) Error() string {
	return fmt.Sprintf("database error: %v", e.Err)
}

type User struct {
	Email string `json:"email"`
	Age   int    `json:"age"`
}

func ValidateUser(user User) error {
	var errs []error

	if user.Email == "" {
		errs = append(errs, ValidationError{Field: "email", Msg: "required"})
	}
	if user.Age < 0 {
		errs = append(errs, ValidationError{Field: "age", Msg: "must be positive"})
	}

	return errors.Join(errs...)
}

func HandleError(err error) {
	var validationErr ValidationError
	if errors.As(err, &validationErr) {
		log.Printf("Validation failed for field: %s", validationErr.Field)
		return
	}

	if errors.Is(err, sql.ErrNoRows) {
		log.Println("Record not found")
		return
	}
}

func demonstrateErrorHandling() {
	user := User{Email: "", Age: -1}
	if err := ValidateUser(user); err != nil {
		HandleError(err)
	}
}

// Example for receivers (Q2)
type Counter struct {
	count int64
	name  string
}

// Value receiver - operates on a copy
func (c Counter) GetName() string {
	return c.name // Safe to return, no mutation
}

// Pointer receiver - operates on the original
func (c *Counter) Increment() {
	atomic.AddInt64(&c.count, 1) // Must use pointer to modify
}

func (c *Counter) GetCount() int64 {
	return atomic.LoadInt64(&c.count) // Pointer for consistency and efficiency
}

func demonstrateReceivers() {
	counter := &Counter{name: "example"}
	counter.Increment()
	fmt.Printf("Counter %s: %d\n", counter.GetName(), counter.GetCount())
}
