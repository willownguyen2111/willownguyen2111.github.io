# OS fundamentals

I think about an operating system in terms of what happens when a program runs and what it needs from the kernel.

- **Kernel.** The privileged core of the operating system manages resources such as CPU time, memory, and devices. Programs request services such as opening a file through system calls. [Linux kernel documentation on the virtual file system](https://docs.kernel.org/filesystems/vfs.html)
- **Processes and threads.** A process is a running instance of a program with its own resources. Threads within a process can share its address space while executing independently.
- **Virtual memory.** A process uses virtual addresses. The system maps those addresses to physical memory as needed and controls access to memory pages. [Linux kernel documentation on memory concepts](https://docs.kernel.org/admin-guide/mm/concepts.html)
- **Files and I/O.** On Linux, programs use file descriptors to read and write open files and resources such as pipes. The kernel handles the underlying operations.

??? example "Try it"

    **TODO** Trace a tiny command from the shell starting a process through opening a file and reading its contents.
