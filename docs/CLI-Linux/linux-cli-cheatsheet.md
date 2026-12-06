# Linux CLI cheatsheet

These are commands I want handy when I’m moving around a Linux system or looking through a file in Bash.

| Command | What it does |
| --- | --- |
| `pwd` | Print the current directory. |
| `ls -la` | List entries in long format, including hidden entries. |
| `cd ..` | Move up one directory. |
| `less sample.log` | Page through a file. Press `q` to exit. |
| `head -n 5 sample.log` | Show the first five lines. |
| `grep -n 'failed' sample.log` | Print matching lines with their line numbers. |

The pipe sends the matching lines to `wc -l`, which counts them. [Bash manual on pipelines](https://www.gnu.org/software/bash/manual/html_node/Pipelines.html)

```bash
grep 'failed' sample.log | wc -l
```

## PowerShell on Windows

In PowerShell, I can count matching lines from the same sample log. [PowerShell documentation for Select-String](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string)

```powershell
Select-String -LiteralPath 'sample.log' -Pattern 'failed' -SimpleMatch -CaseSensitive |
    Measure-Object |
    Select-Object -ExpandProperty Count
```

??? example "Try it with a sample log"

    **TODO** Make a synthetic `sample.log` and try the commands from two different working directories. Compare relative and absolute paths.
