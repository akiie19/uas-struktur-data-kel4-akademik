"""
Pengujian waktu eksekusi operasi insert, search, dan delete pada skala
100, 1.000, dan 10.000 record simulasi.
"""
import gc
import os
import platform
import random
import sys
import time

from structures import DynamicArray, LinkedList, BinarySearchTree, HashTable


def print_device_specs():
    print("=" * 72)
    print("SPESIFIKASI PERANGKAT PENGUJIAN")
    print("=" * 72)
    print(f"Sistem Operasi : {platform.system()} {platform.release()} ({platform.version()})")
    print(f"Arsitektur/CPU : {platform.processor() or platform.machine()}")
    print(f"Versi Python   : {sys.version.split()[0]}")
    print("=" * 72)


def run_benchmark(scales=(100, 1000, 10000), search_count=100):
    insert_results = {name: [] for name in ("Array Dinamis", "Linked List", "BST", "Hash Table")}
    search_results = {name: [] for name in ("Array Dinamis", "Linked List", "BST", "Hash Table")}
    delete_results = {name: [] for name in ("Array Dinamis", "Linked List", "BST", "Hash Table")}

    for n in scales:
        random.seed(2026)
        keys = [f"125501{i:05d}" for i in range(1, n + 1)]
        random.shuffle(keys)
        target_keys = random.sample(keys, min(search_count, n))

        gc.collect()
        gc.disable()

        # 1. Dynamic Array
        da = DynamicArray()
        t0 = time.perf_counter()
        for k in keys:
            da.append(k)
        insert_results["Array Dinamis"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            da.linear_search(lambda x: x, tk)
        search_results["Array Dinamis"].append(time.perf_counter() - t0)
        
        t0 = time.perf_counter()
        for tk in target_keys:
            idx, _ = da.linear_search(lambda x: x, tk)
            if idx != -1:
                da.delete_at(idx)
        delete_results["Array Dinamis"].append(time.perf_counter() - t0)

        # 2. Linked List
        ll = LinkedList()
        t0 = time.perf_counter()
        for k in keys:
            ll.insert_last(k)
        insert_results["Linked List"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            ll.search(lambda x: x == tk)
        search_results["Linked List"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            ll.delete(lambda x: x == tk)
        delete_results["Linked List"].append(time.perf_counter() - t0)

        # 3. Binary Search Tree
        bst = BinarySearchTree()
        t0 = time.perf_counter()
        for k in keys:
            bst.insert(k, k)
        insert_results["BST"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            bst.search(tk)
        search_results["BST"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            bst.delete(tk)
        delete_results["BST"].append(time.perf_counter() - t0)

        # 4. Hash Table
        ht = HashTable(initial_capacity=11)
        t0 = time.perf_counter()
        for k in keys:
            ht.insert(k, k)
        insert_results["Hash Table"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            ht.search(tk)
        search_results["Hash Table"].append(time.perf_counter() - t0)

        t0 = time.perf_counter()
        for tk in target_keys:
            ht.delete(tk)
        delete_results["Hash Table"].append(time.perf_counter() - t0)

        gc.enable()

    return insert_results, search_results, delete_results


def print_table(scales, insert_results, search_results, delete_results):
    print("\nHASIL PENGUKURAN WAKTU EKSEKUSI (DETIK) — TABEL 5.3")
    header = f"{'Operasi':<25} | {'Struktur Data':<14} | {'100 data':>10} | {'1.000 data':>10} | {'10.000 data':>11}"
    print("-" * len(header))
    print(header)
    print("-" * len(header))

    for name in ("Array Dinamis", "Linked List", "BST", "Hash Table"):
        vals = insert_results[name]
        print(f"{'Insert total (n data)':<25} | {name:<14} | {vals[0]:>10.6f} | {vals[1]:>10.6f} | {vals[2]:>11.6f}")

    print("-" * len(header))
    for name in ("Array Dinamis", "Linked List", "BST", "Hash Table"):
        vals = search_results[name]
        print(f"{'Search (100 kunci acak)':<25} | {name:<14} | {vals[0]:>10.6f} | {vals[1]:>10.6f} | {vals[2]:>11.6f}")
    print("-" * len(header))

    for name in ("Array Dinamis", "Linked List", "BST", "Hash Table"):
        vals = delete_results[name]
        print(f"{'Delete (100 kunci acak)':<25} | {name:<14} | {vals[0]:>10.6f} | {vals[1]:>10.6f} | {vals[2]:>11.6f}")
    print("-" * len(header))


CHART_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "docs", "benchmark_chart.png")


def save_chart(scales, insert_results, search_results, filename=CHART_PATH):
    try:
        import matplotlib.pyplot as plt
    except ImportError:
        print("\n[Info] matplotlib belum terpasang; grafik dilewati. Jalankan 'pip install matplotlib' jika ingin auto-generate grafik.")
        return

    fig, axes = plt.subplots(1, 2, figsize=(12, 4.8))
    labels = [str(s) for s in scales]

    for name, vals in insert_results.items():
        axes[0].plot(labels, vals, marker="o", linewidth=2, label=name)
    axes[0].set_title("Waktu Insert Total (n Data)")
    axes[0].set_xlabel("Jumlah Data (n)")
    axes[0].set_ylabel("Waktu Eksekusi (detik)")
    axes[0].grid(True, linestyle="--", alpha=0.5)
    axes[0].legend()

    for name, vals in search_results.items():
        axes[1].plot(labels, vals, marker="o", linewidth=2, label=name)
    axes[1].set_title("Waktu Search (100 Kunci Acak)")
    axes[1].set_xlabel("Jumlah Data (n)")
    axes[1].set_ylabel("Waktu Eksekusi (detik)")
    axes[1].grid(True, linestyle="--", alpha=0.5)
    axes[1].legend()

    plt.tight_layout()
    os.makedirs(os.path.dirname(filename) or ".", exist_ok=True)
    plt.savefig(filename, dpi=200)
    print(f"\n[OK] Grafik perbandingan disimpan ke: {filename}")


def main():
    scales = (100, 1000, 10000)
    print_device_specs()
    insert_results, search_results, delete_results = run_benchmark(scales=scales, search_count=100)
    print_table(scales, insert_results, search_results, delete_results)
    save_chart(scales, insert_results, search_results)


if __name__ == "__main__":
    main()