# SwiftCache — High-Performance In-Memory Cache

SwiftCache is a lightweight, high-performance in-memory caching library designed for modern distributed systems. It provides sub-millisecond latency, built-in cluster support, and a developer-friendly API that makes integration seamless.

## Key Features

- **Blazing Fast**: Achieves over 1M operations per second on commodity hardware with predictable sub-millisecond latency
- **Cluster Ready**: Built-in consistent hashing and automatic rebalancing ensure smooth horizontal scaling without downtime
- **Smart Eviction**: Advanced LRU-K eviction policy outperforms traditional LRU under skewed access patterns
- **Observability First**: Comprehensive metrics, distributed tracing, and health checks out of the box

## Why SwiftCache?

Traditional caching solutions often force you to choose between performance and operational simplicity. SwiftCache eliminates this trade-off through a carefully engineered architecture:

The single-threaded worker model eliminates lock contention entirely, while the event-driven I/O layer maximizes throughput. Persistence is handled through append-only files with configurable fsync policies, ensuring durability without sacrificing speed. Moreover, the gossip-based cluster protocol keeps nodes synchronized with minimal network overhead.

It is designed to be drop-in compatible with existing Memcached clients, making migration straightforward and risk-free.

## Quick Start

```bash
$ curl -LO https://swiftcache.dev/install.sh
$ chmod +x install.sh && ./install.sh
$ swiftcache start --config /etc/swiftcache.yaml
```

Connect from your application:

```go
import "swiftcache.dev/client"

func main() {
    cache := client.New(client.Config{
        Endpoints: []string{"localhost:6379"},
        PoolSize:  100,
    })
    cache.Set("user:1001", []byte(`{"name":"alice"}`), 3600)
}
```

## Configuration

The following parameters control core behavior:

| Parameter | Description | Default |
|---|---|---|
| `max_memory` | Maximum memory usage before eviction | 512MB |
| `eviction_policy` | Key eviction strategy | lru-k |
| `cluster.enabled` | Enable cluster mode | false |
| `persistence.mode` | Persistence strategy (none/aof/rdb) | aof |

For production deployments, it is recommended to enable cluster mode and configure at least three nodes to ensure high availability.

## Performance Benchmarks

Benchmarks were conducted on AWS c6i.4xlarge instances. Results demonstrate consistent performance across diverse workloads:

- **GET operations**: 1.2M ops/sec (p99: 0.4ms)
- **SET operations**: 980K ops/sec (p99: 0.5ms)
- **Mixed workload (80/20)**: 1.05M ops/sec

Compared with mainstream solutions, SwiftCache delivers 2.3x higher throughput at equivalent tail latency.

## Roadmap

We are actively working on several exciting capabilities: native support for serverless environments, enhanced multi-region replication, and a queryable secondary index for structured data. Stay tuned for updates.

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests. We maintain a welcoming and inclusive community.

## License

MIT © SwiftCache Team
