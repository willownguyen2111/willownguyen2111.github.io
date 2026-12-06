# Crontab basics

`cron` runs commands on a schedule. On a Linux system with cron installed, `crontab -l` lists my user’s entries and `crontab -e` opens them for editing.

A user crontab entry starts with five time fields, ordered by minute, hour, day of month, month, and day of week. `*` matches every allowed value for that field.

```text
0 8 * * 1-5 /bin/sh "$HOME/notebook/check.sh" >> "$HOME/notebook/check.log" 2>&1
```

This example runs at 08:00 on weekdays in the timezone cron uses for the entry. `>>` appends standard output to the log, and `2>&1` sends standard error there too.

!!! note "Use explicit paths"

    I use explicit paths because a scheduled job can start with a different working directory or environment than my interactive shell. [Cronie crontab manual](https://github.com/cronie-crond/cronie/blob/master/man/crontab.5)

??? example "Try it"

    **TODO** Write a tiny `check.sh`, run it manually, and compare its output with a scheduled run in a practice environment.
